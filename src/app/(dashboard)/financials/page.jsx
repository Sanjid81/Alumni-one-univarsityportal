"use client";

import { useState } from "react";
import Link from "next/link";
import { 
    ChevronLeft, 
    Check, 
    ArrowRight, 
    AlertTriangle, 
    CreditCard, 
    Building2, 
    CheckCircle2, 
    Download, 
    Home, 
    QrCode,
    Sparkles
} from "lucide-react";
import Swal from "sweetalert2";

export default function FinancialsPage() {
    const [step, setStep] = useState(1); // 1: Details, 2: Review, 3: Receipt
    const [selectedMethod, setSelectedMethod] = useState("bkash"); // bkash, bank, card
    const [packageDetails, setPackageDetails] = useState({
        name: "Alumni One Premium",
        dueDate: "31 July 2026",
        dueAmount: "300 BDT",
        totalPaid: "300 BDT"
    });

    const paymentMethods = [
        {
            id: "bkash",
            title: "bKash",
            description: "Pay securley using your bKash account",
            logo: (
                <div className="flex size-10 items-center justify-center rounded-lg bg-pink-50 text-pink-600 font-bold text-sm shrink-0">
                    bk
                </div>
            )
        },
        {
            id: "bank",
            title: "Bank Transfer",
            description: "Pay securley using your bKash account",
            logo: (
                <div className="flex size-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 shrink-0">
                    <Building2 className="size-5" />
                </div>
            )
        },
        {
            id: "card",
            title: "Card Payment",
            description: "Pay securley using your bKash account",
            logo: (
                <div className="flex size-10 items-center justify-center rounded-lg bg-purple-50 text-purple-600 shrink-0">
                    <CreditCard className="size-5" />
                </div>
            )
        }
    ];

    const handleContinue = () => {
        if (step === 1) {
            setStep(2);
        } else if (step === 2) {
            Swal.fire({
                title: "Processing Payment...",
                html: "Please wait while we confirm your payment.",
                timer: 2000,
                timerProgressBar: true,
                didOpen: () => {
                    Swal.showLoading();
                }
            }).then(() => {
                setStep(3);
                Swal.fire({
                    title: "Payment Successful!",
                    text: "Your subscription has been renewed.",
                    icon: "success",
                    timer: 1500,
                    showConfirmButton: false
                });
            });
        }
    };

    const handleCancel = () => {
        if (step > 1) {
            setStep(step - 1);
        } else {
            Swal.fire({
                title: "Cancel Payment?",
                text: "Are you sure you want to cancel the transaction?",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#1158e5",
                cancelButtonColor: "#ef4444",
                confirmButtonText: "Yes, cancel it"
            }).then((result) => {
                if (result.isConfirmed) {
                    window.location.href = "/";
                }
            });
        }
    };

    return (
        <div className="flex flex-col gap-6 p-6 w-full">
            {/* Header */}
            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <Link 
                        href="/" 
                        className="flex size-9 items-center justify-center rounded-lg border border-border bg-white text-gray-5 transition-colors hover:bg-neutral-grey"
                    >
                        <ChevronLeft className="size-5" />
                    </Link>
                    <div className="flex flex-col">
                        <h1 className="text-title-1 text-gray-10 font-bold">Make Payment</h1>
                        <p className="text-body-2 text-gray-5">
                            Manage your payments, dues, and financial records — all in one place.
                        </p>
                    </div>
                </div>
            </div>

            {/* Stepper progress bar */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className={`flex items-center gap-3 rounded-xl border p-2 bg-white transition-all ${
                    step === 1 ? "border-accent-blue ring-2 ring-accent-blue/10" : "border-border"
                }`}>
                    <div className={`flex size-8 items-center justify-center rounded-full font-bold text-sm ${
                        step >= 1 ? "bg-accent-blue text-white" : "bg-gray-100 text-gray-400"
                    }`}>
                        1
                    </div>
                    <span className="text-button-1 font-semibold text-gray-10">Payment Details</span>
                </div>

                <div className={`flex items-center gap-3 rounded-xl border p-4 bg-white transition-all ${
                    step === 2 ? "border-accent-blue ring-2 ring-accent-blue/10" : "border-border"
                }`}>
                    <div className={`flex size-8 items-center justify-center rounded-full font-bold text-sm ${
                        step >= 2 ? "bg-accent-blue text-white" : "bg-gray-100 text-gray-400"
                    }`}>
                        2
                    </div>
                    <span className="text-button-1 font-semibold text-gray-10">Review & Confirm</span>
                </div>

                <div className={`flex items-center gap-3 rounded-xl border p-4 bg-white transition-all ${
                    step === 3 ? "border-accent-blue ring-2 ring-accent-blue/10" : "border-border"
                }`}>
                    <div className={`flex size-8 items-center justify-center rounded-full font-bold text-sm ${
                        step >= 3 ? "bg-accent-blue text-white" : "bg-gray-100 text-gray-400"
                    }`}>
                        3
                    </div>
                    <span className="text-button-1 font-semibold text-gray-10">Payment Receipts</span>
                </div>
            </div>

            {/* Quick Status / Details Card */}
            <div className="rounded-xl border border-border bg-white p-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 flex-1">
                        <div className="flex flex-col gap-1">
                            <span className="text-[12px] font-medium text-accent-green uppercase tracking-wider">Package</span>
                            <span className="text-card-title-2 text-gray-10 font-bold text-[14px]">{packageDetails.name}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-[12px] font-medium text-gray-5 uppercase tracking-wider">Due Date</span>
                            <span className="text-card-title-2 text-gray-10 font-semibold text-[14px]">{packageDetails.dueDate}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-[12px] font-medium text-accent-red uppercase tracking-wider">Due Amount</span>
                            <span className="text-card-title-2 text-gray-10 font-bold text-[14px]">{packageDetails.dueAmount}</span>
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-[12px] font-medium text-accent-green uppercase tracking-wider">Total Paid</span>
                            <span className="text-card-title-2 text-gray-10 font-bold text-[14px]">{packageDetails.totalPaid}</span>
                        </div>
                    </div>
                    <button 
                        onClick={handleContinue}
                        className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-white px-4 py-2.5 text-button-2 font-semibold text-gray-10 transition-colors hover:bg-neutral-grey"
                    >
                        Make Payment
                        <ArrowRight className="size-4" />
                    </button>
                </div>
            </div>

            {/* Dynamic Step Layouts */}
            {step === 1 && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Left Column: Select Payment Method */}
                    <div className="lg:col-span-2 flex flex-col gap-5">
                        <div className="rounded-xl border border-border bg-white p-6 flex flex-col gap-6">
                            <div className="flex flex-col">
                                <h3 className="text-title-2 font-bold text-gray-10">Payment Method</h3>
                                <p className="text-body-2 text-gray-5">Select your favourite payment method</p>
                            </div>

                            <div className="flex flex-col gap-4">
                                {paymentMethods.map((method) => (
                                    <button 
                                        key={method.id}
                                        onClick={() => setSelectedMethod(method.id)}
                                        className={`flex items-center justify-between p-4 rounded-xl border text-left transition-all ${
                                            selectedMethod === method.id 
                                                ? "border-accent-blue bg-accent-blue/[0.02]" 
                                                : "border-border hover:border-gray-300"
                                        }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            {method.logo}
                                            <div className="flex flex-col">
                                                <span className="text-button-1 font-semibold text-gray-10">{method.title}</span>
                                                <span className="text-body-2 text-gray-5">{method.description}</span>
                                            </div>
                                        </div>
                                        <div className={`flex size-6 items-center justify-center rounded-full border transition-all ${
                                            selectedMethod === method.id 
                                                ? "border-accent-blue bg-accent-blue text-white" 
                                                : "border-gray-300 bg-white"
                                        }`}>
                                            {selectedMethod === method.id && <Check className="size-4" strokeWidth={3} />}
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Alert Warning Box */}
                            <div className="flex gap-3 rounded-lg border border-accent-orange/20 bg-accent-orange/[0.04] p-4 text-accent-orange">
                                <AlertTriangle className="size-5 shrink-0" />
                                <p className="text-body-2 text-gray-10 font-medium">
                                    You will be redirected to the selected payment gateway. Do not close the payment window until your payment is confirmed.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Checkout Summary Box */}
                    <div className="flex flex-col gap-5">
                        <div className="rounded-xl border border-border bg-white p-6 flex flex-col gap-6">
                            <div className="flex flex-col">
                                <h3 className="text-title-2 font-bold text-gray-10">Payment Method</h3>
                                <p className="text-body-2 text-gray-5">Select your favourite payment method</p>
                            </div>

                            {/* Details table */}
                            <div className="flex flex-col gap-3.5">
                                <div className="flex justify-between items-center text-body-2">
                                    <span className="text-gray-5">Package</span>
                                    <span className="font-semibold text-gray-10">Alumni One Premium</span>
                                </div>
                                <div className="flex justify-between items-center text-body-2">
                                    <span className="text-gray-5">Due Date</span>
                                    <span className="font-semibold text-gray-10">31 July, 2026</span>
                                </div>
                                <div className="flex justify-between items-center text-body-2">
                                    <span className="text-gray-5">Total Payment</span>
                                    <span className="font-semibold text-gray-10">300 BDT</span>
                                </div>
                            </div>

                            <hr className="border-border" />

                            {/* Highlighted Amount */}
                            <div className="flex justify-between items-center">
                                <span className="text-button-1 font-semibold text-gray-10">Payment Method</span>
                                <span className="text-title-2 font-bold text-gray-10">30,000 BDT</span>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3">
                                <button 
                                    onClick={handleCancel}
                                    className="flex-1 rounded-md bg-gray-50 border border-border py-3 text-button-2 font-semibold text-gray-10 transition-colors hover:bg-neutral-grey"
                                >
                                    Cancel
                                </button>
                                <button 
                                    onClick={handleContinue}
                                    className="flex-2 rounded-md bg-gray-10 py-3 px-4 text-button-2 font-semibold text-white transition-colors hover:bg-gray-10/90 flex items-center justify-center gap-2"
                                >
                                    Continue To Payment
                                    <ArrowRight className="size-4" />
                                </button>
                            </div>

                            {/* Footnote */}
                            <p className="text-center text-[11px] text-gray-5 mt-1">
                                This amount includes all associated fees and charges
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="max-w-2xl mx-auto w-full flex flex-col gap-6">
                    <div className="rounded-xl border border-border bg-white p-6 flex flex-col gap-6">
                        <div className="text-center flex flex-col items-center gap-2">
                            <div className="flex size-14 items-center justify-center rounded-full bg-accent-blue/10 text-accent-blue mb-2">
                                <QrCode className="size-8" />
                            </div>
                            <h3 className="text-title-2 font-bold text-gray-10">Gateway Redirection</h3>
                            <p className="text-body-2 text-gray-5 max-w-md">
                                You are about to initiate payment via <span className="font-semibold uppercase text-accent-blue">{selectedMethod}</span>. Please verify the amount and details below before initiating secure gateway.
                            </p>
                        </div>

                        <div className="rounded-xl border border-border p-4 bg-surface flex flex-col gap-4">
                            <div className="flex justify-between border-b border-border/80 pb-3">
                                <span className="text-body-2 text-gray-5">Selected Gateway</span>
                                <span className="text-body-2 font-bold text-gray-10 uppercase">{selectedMethod} Gateway</span>
                            </div>
                            <div className="flex justify-between border-b border-border/80 pb-3">
                                <span className="text-body-2 text-gray-5">Subscription Package</span>
                                <span className="text-body-2 font-semibold text-gray-10">{packageDetails.name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-body-2 text-gray-5">Payable Amount</span>
                                <span className="text-body-2 font-bold text-accent-blue">{packageDetails.dueAmount}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <button 
                                onClick={handleCancel}
                                className="flex-1 rounded-md border border-border bg-white py-3 text-button-2 font-semibold text-gray-10 hover:bg-neutral-grey"
                            >
                                Back
                            </button>
                            <button 
                                onClick={handleContinue}
                                className="flex-1 rounded-md bg-gray-10 py-3 text-button-2 font-semibold text-white hover:bg-gray-10/90"
                            >
                                Confirm & Pay
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="max-w-2xl mx-auto w-full flex flex-col gap-6">
                    <div className="rounded-xl border border-border bg-white p-8 flex flex-col items-center gap-6 text-center">
                        <div className="flex size-16 items-center justify-center rounded-full bg-accent-green/10 text-accent-green mb-2">
                            <CheckCircle2 className="size-10" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <h2 className="text-title-1 font-bold text-gray-10">Payment Successful!</h2>
                            <p className="text-body-2 text-gray-5">
                                Thank you for your payment. Your receipt has been generated and your account is up to date.
                            </p>
                        </div>

                        {/* Invoice Receipt details */}
                        <div className="w-full rounded-xl border border-border p-5 bg-surface text-left flex flex-col gap-4">
                            <div className="flex justify-between border-b border-border/60 pb-3">
                                <span className="text-body-2 text-gray-5">Receipt Number</span>
                                <span className="text-body-2 font-mono font-bold text-gray-10">REC-2026-{Math.floor(Math.random() * 900000 + 100000)}</span>
                            </div>
                            <div className="flex justify-between border-b border-border/60 pb-3">
                                <span className="text-body-2 text-gray-5">Payment Method</span>
                                <span className="text-body-2 font-semibold text-gray-10 uppercase">{selectedMethod}</span>
                            </div>
                            <div className="flex justify-between border-b border-border/60 pb-3">
                                <span className="text-body-2 text-gray-5">Date & Time</span>
                                <span className="text-body-2 font-semibold text-gray-10">{new Date().toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-body-2 text-gray-5">Amount Paid</span>
                                <span className="text-body-2 font-bold text-accent-green">{packageDetails.dueAmount}</span>
                            </div>
                        </div>

                        {/* Success Actions */}
                        <div className="flex flex-col sm:flex-row gap-3 w-full mt-4">
                            <button 
                                onClick={() => {
                                    Swal.fire({
                                        title: "Downloading Receipt...",
                                        text: "Your download will start shortly.",
                                        icon: "success",
                                        timer: 1500,
                                        showConfirmButton: false
                                    });
                                }}
                                className="flex-1 rounded-md border border-border bg-white py-3 flex items-center justify-center gap-2 text-button-2 font-semibold text-gray-10 hover:bg-neutral-grey"
                            >
                                <Download className="size-4" />
                                Download Receipt
                            </button>
                            <Link 
                                href="/" 
                                className="flex-1 bg-accent-blue text-white hover:bg-accent-blue/90 rounded-md py-3 font-semibold text-sm flex items-center justify-center gap-2"
                            >
                                <Home className="size-4" />
                                Back to Home
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
