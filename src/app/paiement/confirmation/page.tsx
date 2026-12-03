import Link from "next/link";

export default function PaiementConfirmationPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] py-20 px-4">
      <div className="max-w-xl mx-auto p-8 rounded-3xl bg-white dark:bg-[#0D1B2A] border-2 border-[#087B53] shadow-lg text-center space-y-5">
        <div className="w-14 h-14 rounded-full bg-[#087B53]/15 text-[#087B53] flex items-center justify-center mx-auto text-2xl font-bold">
          ✓
        </div>
        <h1 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
          Confirmation enregistrée
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Merci pour votre confiance. Votre récapitulatif et vos justificatifs officiels Briser les Frontières vous sont transmis par e-mail.
        </p>
        <Link
          href="/"
          className="inline-flex px-6 py-3 rounded-full bg-[#087B53] hover:bg-[#065F41] text-white text-xs font-heading font-bold uppercase tracking-wider"
        >
          Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}
