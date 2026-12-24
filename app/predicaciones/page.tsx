import { SermonCard } from "@/components/SermonCard";
import { listSermons } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata = { title: "Predicaciones" };
export default async function SermonsPage() {
  const sermons = await listSermons();

  return (
    <main>
      <section className="page-head page-head-center">
        <div className="container">
          <span className="eyebrow">PREDICACIONES</span>
          <h1>Mensajes para fortalecer tu fe</h1>
          <p>
            Escucha y comparte las predicaciones de nuestros pastores y líderes. Cada mensaje es una invitación a
            caminar firmes en la fe.
          </p>
        </div>
      </section>

      <section className="container section-list">
        {sermons.length === 0 ? (
          <div className="empty">
            <strong>Próximamente nuevas predicaciones</strong>
            <p>Estamos preparando los próximos mensajes para compartirlos contigo.</p>
          </div>
        ) : (
          <div className="cards-2">
            {sermons.map((sermon) => (
              <SermonCard key={sermon.id} sermon={sermon} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
