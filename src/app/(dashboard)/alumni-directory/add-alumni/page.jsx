import { AddAlumniForm } from "@/features/alumni/components/add-alumni-form";

export const metadata = {
    title: "Add New Alumni | AlumniOne",
    description: "Register a new graduate into the alumni directory database.",
};

export default function Page() {
    return <AddAlumniForm />;
}
