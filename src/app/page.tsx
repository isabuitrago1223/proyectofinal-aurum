export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-aurum-dark tracking-tighter">AURUM</h1>
        <p className="text-2xl text-aurum-rose mt-4 font-medium italic">
          Detalles personalizados para momentos especiales
        </p>
        
        <div className="mt-12 inline-block px-8 py-4 bg-white/40 backdrop-blur-md rounded-2xl border border-aurum-rose shadow-sm">
          <p className="text-aurum-dark font-semibold">Proyecto Formativo - SENA</p>
          <p className="text-sm opacity-80">Isabella · Tatiana · Karen</p>
        </div>
      </div>
    </main>
  );
}