"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";
import BitacoraCommentManager from "./bitacora-comment-manager";
import BitacoraPostManager from "./bitacora-post-manager";
import ImagenGalleryManager from "./imagen-gallery-manager";

type Profile = {
  role: "admin" | "cliente" | string;
};

type PendingRequest = {
  id: number;
  nombre_espacio: string;
  barrio: string | null;
  whatsapp: string;
  estado: string;
  tipo_servicio: string | null;
  capacidad: number | null;
  precio_desde?: number | null;
  precio_hasta?: number | null;
  disciplinas?: string[] | null;
  caracteristicas?: string[] | null;
  imagen_url?: string | null;
  fotos_adicionales?: unknown;
  email?: string | null;
  contacto?: string | null;
  direccion?: string | null;
  ubicacion_ref?: string | null;
  medios_contacto?: string[] | null;
  horarios_notas?: string | null;
  created_at: string;
};

function normalizeImageList(value: unknown): string[] {
  if (!value) return [];

  if (Array.isArray(value)) {
    return value
      .map((item) => (typeof item === "string" ? item.trim() : String(item ?? "").trim()))
      .filter(Boolean);
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return [];

    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed
          .map((item) => (typeof item === "string" ? item.trim() : String(item ?? "").trim()))
          .filter(Boolean);
      }
    } catch {
      // ignore
    }

    return trimmed
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
}

const ADMIN_EMAILS = new Set([
  "ttservicios.arg@gmail.com",
  "admin@danzalab.com",
  "admin@danzalab.com",
  "hola@danzalab.com",
]);

function normalizeRole(value: unknown): "admin" | "cliente" | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === "admin") return "admin";
  if (normalized === "cliente" || normalized === "client" || normalized === "user") return "cliente";
  return null;
}

function formatSupabaseError(
  error: { message?: string; details?: string; hint?: string; code?: string } | null,
) {
  if (!error) return "Error desconocido";
  return [error.message, error.details, error.hint, error.code].filter(Boolean).join(" · ");
}

function createSpaceSlug(name: string, id: number) {
  const normalizedName = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${normalizedName || "sala"}-${id}`;
}

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [requests, setRequests] = useState<PendingRequest[]>([]);
  const [spaces, setSpaces] = useState<Array<{ id: number; nombre: string; barrio: string | null; tipo: string | null; capacidad: number | null }>>([]);
  const [previewRequest, setPreviewRequest] = useState<PendingRequest | null>(null);
  const [pressedAction, setPressedAction] = useState<Record<number, "approve" | "reject">>({});
  const [error, setError] = useState<string | null>(null);

  const loadProfile = useCallback(async (userId: string | undefined) => {
    if (!userId) {
      setProfile(null);
      return;
    }

    try {
      const { data, error: profileError } = await supabase
        .from("profiles")
        .select("role, id, email")
        .eq("id", userId)
        .maybeSingle();

      if (!profileError && data) {
        const role = normalizeRole(data.role) ?? "cliente";
        setProfile({ role });
        return;
      }

      const { data: sessionData } = await supabase.auth.getSession();
      const currentUser = sessionData.session?.user;
      const directRole = normalizeRole(currentUser?.app_metadata?.role ?? currentUser?.user_metadata?.role);
      const email = currentUser?.email?.toLowerCase();

      if (directRole === "admin") {
        setProfile({ role: "admin" });
        return;
      }

      if (email && ADMIN_EMAILS.has(email)) {
        setProfile({ role: "admin" });
        return;
      }

      setProfile({ role: "cliente" });
    } catch (error) {
      console.error("loadProfile failed", error);
      setProfile({ role: "cliente" });
    }
  }, []);

  const loadPendingRequests = useCallback(async () => {
    const { data, error: requestsError } = await supabase
      .from("espacios_solicitudes")
      .select("id, nombre_espacio, barrio, whatsapp, estado, tipo_servicio, capacidad, precio_desde, disciplinas, caracteristicas, imagen_url, fotos_adicionales, email, created_at")
      .eq("estado", "pendiente")
      .order("created_at", { ascending: false });

    if (requestsError) {
      console.error(requestsError);
      return;
    }

    const result = (data ?? []) as PendingRequest[];
    setRequests(result);
  }, []);

  async function removeActiveSpaces() {
    if (!spaces.length) return;

    const ids = spaces.map((space) => space.id);
    const { error } = await supabase
      .from("salas")
      .update({ activa: false })
      .in("id", ids);

    if (error) {
      console.error("Error al eliminar salas activas:", error);
      setError("No pudimos eliminar las salas activas.");
      return;
    }

    setSpaces([]);
    setError(null);
  }

  const loadActiveSpaces = useCallback(async () => {
    const { data, error } = await supabase
      .from("salas")
      .select("*")
      .order("nombre");

    if (error) {
      console.error(error);
      return;
    }

    const activeSpaces = (data ?? []).filter((item) => {
      const value = item?.activa;
      return value === true || value === 1 || value === "true" || value === "TRUE";
    });

    setSpaces(
      activeSpaces.map((item) => ({
        id: item.id,
        nombre: item.nombre || item.nombre_espacio || "Sala sin nombre",
        barrio: item.zona || item.barrio || "Sin barrio",
        tipo: item.tipo || "Formación",
        capacidad: item.capacidad ?? 0,
      }))
    );
  }, []);

  const refreshAccess = useCallback(async () => {
    const { data: sessionData } = await supabase.auth.getSession();
    const currentSession = sessionData.session;
    setSession(currentSession);

    if (!currentSession?.user?.id) {
      setProfile(null);
      setLoading(false);
      return;
    }

    await loadProfile(currentSession.user.id);
    setLoading(false);
  }, [loadProfile]);

  useEffect(() => {
    void Promise.resolve().then(refreshAccess);

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (!nextSession?.user?.id) {
        setProfile(null);
        setLoading(false);
        return;
      }

      loadProfile(nextSession.user.id).finally(() => setLoading(false));
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [loadProfile, refreshAccess]);

  useEffect(() => {
    void Promise.resolve().then(() => {
      if (profile?.role === "admin") {
        return Promise.all([loadPendingRequests(), loadActiveSpaces()]);
      }
    });
  }, [loadActiveSpaces, loadPendingRequests, profile]);

  async function handleSignIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthLoading(true);
    setError(null);

    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError(signInError.message);
      setAuthLoading(false);
      return;
    }

    if (data.user?.id) {
      await loadProfile(data.user.id);
      setSession(data.session);
    }

    setAuthLoading(false);
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    setSession(null);
    setProfile(null);
    setRequests([]);
  }

  async function approveRequest(requestId: number) {
    setError(null);
    setPressedAction((previous) => ({ ...previous, [requestId]: "approve" }));

    const { data: requestData, error: requestError } = await supabase
      .from("espacios_solicitudes")
      .select("*")
      .eq("id", requestId)
      .single();

    if (requestError || !requestData) {
      console.error("No se pudo cargar la solicitud:", requestError);
      setError(`No se pudo cargar la solicitud: ${requestError?.message ?? "no encontrada"}`);
      return;
    }

    const additionalImages = normalizeImageList(requestData.fotos_adicionales);

    const spacePayload = {
      nombre: requestData.nombre_espacio,
      slug: createSpaceSlug(requestData.nombre_espacio, requestId),
      zona: requestData.barrio || "Otro",
      capacidad: requestData.capacidad ?? 8,
      disciplinas: requestData.disciplinas ?? [],
      caracteristicas: requestData.caracteristicas ?? [],
      precio_hora: requestData.precio_desde ?? null,
      whatsapp: requestData.whatsapp ?? "",
      imagen_url: String(requestData.imagen_url ?? "").trim() || null,
      fotos_adicionales: additionalImages.length ? additionalImages : null,
      activa: true,
    };

    const { data: publishedSpace, error: insertError } = await supabase
      .from("salas")
      .insert([spacePayload])
      .select("id")
      .single();
    if (insertError) {
      const errorMessage = formatSupabaseError(insertError);
      console.error("No se pudo insertar la sala:", JSON.stringify(insertError, Object.getOwnPropertyNames(insertError)));
      setError(`No se pudo publicar la sala: ${errorMessage}`);
      return;
    }
    if (!publishedSpace) {
      setError("La sala se creó, pero no pudimos recuperar su enlace público.");
      return;
    }

    const { error: updateError } = await supabase
      .from("espacios_solicitudes")
      .update({ estado: "aprobado", updated_at: new Date().toISOString() })
      .eq("id", requestId);

    if (updateError) {
      const errorMessage = formatSupabaseError(updateError);
      console.error("No se pudo actualizar la solicitud:", JSON.stringify(updateError, Object.getOwnPropertyNames(updateError)));
      setError(`La sala se creó, pero no se pudo actualizar el estado: ${errorMessage}`);
      return;
    }

    try {
      const emailToSend = String(requestData.email ?? "").trim();
      if (emailToSend) {
        const response = await fetch("/api/approval-notification", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to: emailToSend,
            spaceName: requestData.nombre_espacio,
            contactName: requestData.contacto,
            spaceId: publishedSpace.id,
          }),
        });

        const responseData = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(responseData?.error || "No se pudo enviar el mail de notificación.");
        }
      }
    } catch (notificationError) {
      console.error("Approval email notification failed:", notificationError);
      setError("La sala quedó aprobada, pero no se pudo enviar el email de notificación.");
    }

    await Promise.all([loadPendingRequests(), loadActiveSpaces()]);
  }

  async function rejectRequest(requestId: number) {
    setPressedAction((previous) => ({ ...previous, [requestId]: "reject" }));

    const { error } = await supabase
      .from("espacios_solicitudes")
      .update({ estado: "rechazado", updated_at: new Date().toISOString() })
      .eq("id", requestId);

    if (!error) {
      await Promise.all([loadPendingRequests(), loadActiveSpaces()]);
    }
  }

  if (loading) {
    return <main className="admin-shell"><div className="admin-card"><p>Cargando acceso administrativo...</p></div></main>;
  }

  if (!session) {
    return (
      <main className="admin-shell">
        <div className="admin-card admin-card--login">
          <div className="inner-label">Danza Lab · Administración</div>
          <h1>Ingresar</h1>
          <form onSubmit={handleSignIn} className="admin-form" autoComplete="off">
            <label>Email
              <input type="email" name="admin-login-email" autoComplete="off" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </label>
            <label>Contraseña
              <input type="password" name="admin-login-password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            </label>
            {error && <p className="admin-error">{error}</p>}
            <button className="btn" type="submit" disabled={authLoading}>
              {authLoading ? "Ingresando..." : "Entrar"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  if (profile?.role !== "admin") {
    return (
      <main className="admin-shell">
        <div className="admin-card">
          <div className="inner-label">Acceso restringido</div>
          <h1>Sin permisos</h1>
          <p>Este usuario no tiene permisos de administrador.</p>
          <button className="btn" onClick={handleSignOut}>Cerrar sesión</button>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <div className="admin-card admin-card--wide">
        <div className="admin-header">
          <div>
            <div className="inner-label">Ensaya · Gestión</div>
            <h1>Panel de gestión mensual</h1>
          </div>
          <button className="btn-outline" onClick={handleSignOut}>Salir</button>
        </div>

        {error && <p className="admin-error">{error}</p>}

        <div className="admin-grid">
          <div className="admin-panel">
            <h3>Solicitudes pendientes</h3>
            <p className="hint">Revisión previa antes de publicar.</p>

            {requests.length ? (
              requests.map((request) => {
                const galleryImages = normalizeImageList(request.fotos_adicionales);
                const displayImages = [request.imagen_url, ...galleryImages].filter((item): item is string => Boolean(item && item.trim()));

                return (
                  <div className="pending-request-card" key={request.id}>
                    <div className="pending-request-header">
                      <div>
                        <strong>{request.nombre_espacio}</strong>
                        <span>{request.barrio ?? "Sin barrio"}</span>
                      </div>
                      <div className="approval-actions">
                        <button className="mini-btn mini-btn--preview" onClick={() => setPreviewRequest(request)}>Ver</button>
                        <button className={`mini-btn mini-btn--approve ${pressedAction[request.id] === "approve" ? "is-clicked" : ""}`} onClick={() => approveRequest(request.id)}>Aprobar</button>
                        <button className="mini-btn mini-btn--reject" onClick={() => rejectRequest(request.id)}>Rechazar</button>
                      </div>
                    </div>

                    <div className="pending-request-meta">
                      <div>
                        <span>Contacto</span>
                        <strong>{request.contacto || "No indicado"}</strong>
                      </div>
                      <div>
                        <span>WhatsApp</span>
                        <strong>{request.whatsapp || "No indicado"}</strong>
                      </div>
                      <div>
                        <span>Email</span>
                        <strong>{request.email || "No indicado"}</strong>
                      </div>
                      <div>
                        <span>Capacidad</span>
                        <strong>{request.capacidad ? `${request.capacidad} personas` : "No indicado"}</strong>
                      </div>
                      <div>
                        <span>Tipo</span>
                        <strong>{request.tipo_servicio || "No indicado"}</strong>
                      </div>
                      <div>
                        <span>Precio</span>
                        <strong>{request.precio_desde != null || request.precio_hasta != null ? `$${request.precio_desde ?? 0} - $${request.precio_hasta ?? 0}` : "No indicado"}</strong>
                      </div>
                    </div>

                    {(request.direccion || request.ubicacion_ref || request.disciplinas?.length || request.caracteristicas?.length || request.horarios_notas || request.medios_contacto?.length) && (
                      <div className="pending-request-detail-list">
                        {request.direccion && <p><strong>Dirección:</strong> {request.direccion}</p>}
                        {request.ubicacion_ref && <p><strong>Referencia:</strong> {request.ubicacion_ref}</p>}
                        {request.disciplinas?.length ? <p><strong>Disciplinas:</strong> {request.disciplinas.join(", ")}</p> : null}
                        {request.caracteristicas?.length ? <p><strong>Características:</strong> {request.caracteristicas.join(", ")}</p> : null}
                        {request.medios_contacto?.length ? <p><strong>Medio de contacto:</strong> {request.medios_contacto.join(", ")}</p> : null}
                        {request.horarios_notas && <p><strong>Notas:</strong> {request.horarios_notas}</p>}
                      </div>
                    )}

                    {displayImages.length > 0 && (
                      <div className="pending-request-photos">
                        <div className="pending-request-photos__grid">
                          {displayImages.map((photoUrl, index) => (
                            <img key={`${photoUrl}-${index}`} src={photoUrl} alt={`${request.nombre_espacio} vista ${index + 1}`} />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <p className="hint">No hay solicitudes pendientes por revisar.</p>
            )}

            <Link className="btn-outline" href="/ensaya/salas">Ver listado público</Link>
          </div>

          <div className="admin-panel">
            <h3>Espacios activos</h3>
            <p className="hint">Los que ya están publicados en el buscador.</p>

            {spaces.length ? (
              spaces.map((space) => (
                <div className="space-list-item" key={space.id}>
                  <span>{space.nombre} · {space.barrio ?? "Sin barrio"}</span>
                  <span>{space.tipo ?? "Formación"}</span>
                </div>
              ))
            ) : (
              <p className="hint">No hay espacios activos todavía.</p>
            )}

            <button className="btn btn-add" onClick={removeActiveSpaces} disabled={!spaces.length}>Eliminar salas</button>
          </div>
        </div>

        <div className="admin-panel admin-bitacora-panel">
          <BitacoraCommentManager />
        </div>

        <div className="admin-panel admin-bitacora-panel">
          <ImagenGalleryManager />
        </div>

        <div className="admin-panel admin-bitacora-panel">
          <BitacoraPostManager />
        </div>
      </div>

      {previewRequest && (
        <div className="admin-preview-backdrop" onClick={() => setPreviewRequest(null)}>
          <div className="admin-preview-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setPreviewRequest(null)} aria-label="Cerrar vista previa">
              ×
            </button>

            <div className="inner-label">Vista previa · Sala aprobada</div>
            <h2>{previewRequest.nombre_espacio}</h2>

            <div className="admin-preview-cover">
              {previewRequest.imagen_url ? (
                <img src={previewRequest.imagen_url} alt={previewRequest.nombre_espacio} />
              ) : (
                <div className="admin-preview-placeholder">Sin imagen</div>
              )}
            </div>

            {normalizeImageList(previewRequest.fotos_adicionales).length > 0 && (
              <div className="admin-preview-gallery">
                {normalizeImageList(previewRequest.fotos_adicionales).map((photo, index) => (
                  <img key={`${photo}-${index}`} src={photo} alt={`${previewRequest.nombre_espacio} foto adicional ${index + 1}`} />
                ))}
              </div>
            )}

            <div className="admin-preview-summary">
              <span>{previewRequest.barrio ?? "Sin barrio"}</span>
              <span>{previewRequest.tipo_servicio ?? "Formación y práctica"}</span>
            </div>

            <div className="admin-preview-grid">
              <div>
                <span>Capacidad</span>
                <strong>{previewRequest.capacidad ?? 0} personas</strong>
              </div>
              <div>
                <span>Precio</span>
                <strong>{previewRequest.precio_desde != null ? `$${Number(previewRequest.precio_desde).toLocaleString("es-AR")}/hora` : "Consultar"}</strong>
              </div>
            </div>

            <div className="admin-preview-tags">
              {(previewRequest.disciplinas ?? []).length > 0 ? (
                (previewRequest.disciplinas ?? []).map((discipline) => (
                  <span key={discipline}>{discipline}</span>
                ))
              ) : (
                <span>Formación</span>
              )}
              {(previewRequest.caracteristicas ?? []).slice(0, 4).map((feature) => (
                <span key={feature}>{feature}</span>
              ))}
            </div>

            <p className="admin-preview-contact">Contacto: {previewRequest.whatsapp}</p>
            <button className="btn admin-preview-close" onClick={() => setPreviewRequest(null)}>Cerrar</button>
          </div>
        </div>
      )}
    </main>
  );
}
