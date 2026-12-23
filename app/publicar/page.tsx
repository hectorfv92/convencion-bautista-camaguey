import { SignInWithFreebuff } from "@freebuff/auth/react";
import { freebuff } from "@/lib/freebuff";
import { PublishForm } from "./PublishForm";

export const dynamic = "force-dynamic";

export default async function PublishPage() {
  const user = await freebuff.getUser();

  return (
    <main>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">Publicar</span>
          <h1>Comparte una actividad</h1>
          <p>
            Sube las fotos de tu culto, campamento o servicio comunitario. La publicación quedará visible para
            todas las iglesias.
          </p>
        </div>
      </section>

      {!user ? (
        <div className="container">
          <div className="signin-card">
            <span className="eyebrow" style={{ justifyContent: "center" }}>
              Solo miembros
            </span>
            <h2>Entra para publicar</h2>
            <p>
              Para subir fotos necesitas una cuenta. Entra con tu cuenta de Freebuff (Google, GitHub o Apple). Es
              rápido y seguro.
            </p>
            <SignInWithFreebuff returnTo="/publicar" className="btn btn-primary">
              Entrar para publicar
            </SignInWithFreebuff>
          </div>
        </div>
      ) : (
        <div className="container">
          <PublishForm userName={user.name ?? user.email ?? "Miembro"} />
        </div>
      )}
    </main>
  );
}
