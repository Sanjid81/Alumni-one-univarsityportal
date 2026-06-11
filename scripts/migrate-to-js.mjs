/**
 * One-time TS → JS migration script. Run from frontend/: node scripts/migrate-to-js.mjs
 */
import fs from "fs";
import path from "path";
import ts from "typescript";

const ROOT = path.resolve(import.meta.dirname, "..");

function walk(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === "node_modules" || ent.name === ".next" || ent.name === "scripts") continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(full, acc);
    else if (/\.tsx?$/.test(ent.name) && ent.name !== "next-env.d.ts") acc.push(full);
  }
  return acc;
}

function typeToJSDoc(type, sourceFile) {
  if (!type) return "any";
  const text = type.getText(sourceFile);
  return text
    .replace(/\bstring\b/g, "string")
    .replace(/\bnumber\b/g, "number")
    .replace(/\bboolean\b/g, "boolean")
    .replace(/React\.ReactNode/g, "import('react').ReactNode")
    .replace(/import\("react"\)\.ReactNode/g, "import('react').ReactNode");
}

function declToJSDoc(node, sourceFile) {
  if (ts.isInterfaceDeclaration(node)) {
    const name = node.name.text;
    const lines = ["/**", ` * @typedef {object} ${name}`];
    for (const member of node.members) {
      if (!ts.isPropertySignature(member) || !member.name) continue;
      const prop = member.name.getText(sourceFile);
      const opt = member.questionToken ? " [optional]" : "";
      lines.push(` * @property {${typeToJSDoc(member.type, sourceFile)}} ${prop}${opt}`);
    }
    lines.push(" */");
    return lines.join("\n");
  }
  if (ts.isTypeAliasDeclaration(node)) {
    const name = node.name.text;
    const typeText = node.type ? typeToJSDoc(node.type, sourceFile) : "any";
    return `/**\n * @typedef {${typeText}} ${name}\n */`;
  }
  return null;
}

function stripTypeOnlyImport(node, context) {
  if (!ts.isImportDeclaration(node)) return node;
  const clause = node.importClause;
  if (!clause) return node;
  if (clause.isTypeOnly) return undefined;

  if (clause.namedBindings && ts.isNamedImports(clause.namedBindings)) {
    const elements = clause.namedBindings.elements.filter((el) => !el.isTypeOnly);
    if (elements.length === 0 && !clause.name) return undefined;
    if (elements.length === clause.namedBindings.elements.length) return node;
    return ts.factory.updateImportDeclaration(
      node,
      node.modifiers,
      ts.factory.updateImportClause(
        clause,
        false,
        clause.name,
        elements.length
          ? ts.factory.updateNamedImports(clause.namedBindings, elements)
          : undefined,
      ),
      node.moduleSpecifier,
      node.attributes,
    );
  }
  return node;
}

function visit(node, context, jsdocBlocks) {
  if (ts.isImportDeclaration(node)) {
    const stripped = stripTypeOnlyImport(node, context);
    if (stripped === undefined) return undefined;
    return stripped;
  }

  if (ts.isExportDeclaration(node)) {
    if (node.isTypeOnly) return undefined;
    if (node.exportClause && ts.isNamedExports(node.exportClause)) {
      const elements = node.exportClause.elements.filter((el) => !el.isTypeOnly);
      if (elements.length === 0) return undefined;
      if (elements.length !== node.exportClause.elements.length) {
        return ts.factory.updateExportDeclaration(
          node,
          node.modifiers,
          false,
          ts.factory.updateNamedExports(node.exportClause, elements),
          node.moduleSpecifier,
          node.attributes,
        );
      }
    }
  }

  if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) {
    const doc = declToJSDoc(node, node.getSourceFile());
    if (doc) jsdocBlocks.push(doc);
    return undefined;
  }

  if (ts.isAsExpression(node) || ts.isTypeAssertionExpression(node) || ts.isSatisfiesExpression(node)) {
    return ts.visitEachChild(node.expression, (n) => visit(n, context, jsdocBlocks), context);
  }

  if (ts.isFunctionDeclaration(node)) {
    return ts.factory.updateFunctionDeclaration(
      node,
      node.modifiers,
      undefined,
      node.name,
      undefined,
      node.parameters.map(stripParam),
      undefined,
      stripBody(node.body),
    );
  }

  if (ts.isArrowFunction(node)) {
    return ts.factory.updateArrowFunction(
      node,
      node.modifiers,
      undefined,
      node.parameters.map(stripParam),
      undefined,
      node.equalsGreaterThanToken,
      stripBody(node.body),
    );
  }

  if (ts.isFunctionExpression(node)) {
    return ts.factory.updateFunctionExpression(
      node,
      node.modifiers,
      undefined,
      node.name,
      undefined,
      node.parameters.map(stripParam),
      undefined,
      stripBody(node.body),
    );
  }

  if (ts.isMethodDeclaration(node)) {
    return ts.factory.updateMethodDeclaration(
      node,
      node.modifiers,
      node.asteriskToken,
      node.name,
      node.questionToken,
      undefined,
      node.parameters.map(stripParam),
      undefined,
      stripBody(node.body),
    );
  }

  if (ts.isVariableDeclaration(node)) {
    return ts.factory.updateVariableDeclaration(
      node,
      node.name,
      undefined,
      node.initializer,
    );
  }

  if (ts.isParameter(node)) {
    return stripParam(node);
  }

  if (ts.isPropertyDeclaration(node)) {
    return ts.factory.updatePropertyDeclaration(
      node,
      node.modifiers,
      node.name,
      node.questionToken,
      undefined,
      node.initializer,
    );
  }

  if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === "useState") {
    if (node.typeArguments?.length) {
      return ts.factory.updateCallExpression(
        node,
        node.expression,
        undefined,
        node.arguments,
      );
    }
  }

  return ts.visitEachChild(node, (n) => visit(n, context, jsdocBlocks), context);
}

function stripParam(param) {
  if (ts.isParameter(param)) {
    return ts.factory.updateParameterDeclaration(
      param,
      param.modifiers,
      param.dotDotDotToken,
      param.name,
      undefined,
      param.initializer,
    );
  }
  return param;
}

function stripBody(body) {
  if (!body) return body;
  return ts.visitEachChild(body, (n) => visit(n, ts.nullTransformationContext, []), ts.nullTransformationContext);
}

function transformSource(sourceText, fileName) {
  const kind = fileName.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sourceFile = ts.createSourceFile(fileName, sourceText, ts.ScriptTarget.Latest, true, kind);
  const jsdocBlocks = [];

  const transformer = (context) => (root) => {
    const visitNode = (node) => visit(node, context, jsdocBlocks);
    return ts.visitNode(root, visitNode);
  };

  const result = ts.transform(sourceFile, [transformer]);
  const printer = ts.createPrinter({ newLine: ts.NewLineKind.LF });
  let output = printer.printFile(result.transformed[0]);
  result.dispose();

  if (jsdocBlocks.length) {
    output = `${jsdocBlocks.join("\n\n")}\n\n${output}`;
  }

  output = output
    .replace(/^import type /gm, "import ")
    .replace(/,\s*type /g, ", ")
    .replace(/\btype ([A-Z][A-Za-z0-9_]*)\b/g, "$1")
    .replace(/\s+as const\b/g, "")
    .replace(/:\s*React\.ReactNode/g, "")
    .replace(/<[^>]+>\(/g, "(") // crude generic call cleanup
    .replace(/export function ([A-Za-z0-9_]+)<[^>]+>\(/g, "export function $1(")
    .replace(/function ([A-Za-z0-9_]+)<[^>]+>\(/g, "function $1(");

  return output.trimEnd() + "\n";
}

const files = walk(ROOT).filter((f) => !f.includes(`${path.sep}scripts${path.sep}`));
const changed = [];

for (const file of files) {
  const source = fs.readFileSync(file, "utf8");
  const out = transformSource(source, path.basename(file));
  const newPath = file.replace(/\.tsx$/, ".jsx").replace(/\.ts$/, ".js");
  fs.writeFileSync(newPath, out, "utf8");
  if (newPath !== file) {
    fs.unlinkSync(file);
    changed.push({ from: path.relative(ROOT, file), to: path.relative(ROOT, newPath) });
  }
}

console.log(JSON.stringify({ count: changed.length, changed }, null, 2));
