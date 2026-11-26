import AuthPanel from "./AuthPanel";
import Insert from "./Insert/page";
import Retrive from "./Retrive/page";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="/" className="text-lg font-bold tracking-tight">Alias URL Management System</a>
          <a href="#create" className="text-sm font-medium text-indigo-700 hover:text-indigo-900">Create an alias</a>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-600">Simple. Flexible. Controlled.</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Short links, with the access you choose.</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Create easy-to-share URL aliases. Make them public for everyone or private for access through your account.
          </p>
          <a href="#create" className="mt-7 inline-flex rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-700">Get started</a>
        </div>
        <AuthPanel />
      </section>

      <section id="create" className="mx-auto grid max-w-6xl gap-6 px-6 pb-16 lg:grid-cols-2">
        <Insert />
        <Retrive />
      </section>

      <footer className="border-t border-slate-200 bg-white px-6 py-6 text-center text-sm text-slate-500">
        Alias URL Management System · Built with Next.js and MongoDB
      </footer>
    </main>
  );
}
