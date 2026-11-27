"use client";

import { useState } from "react";
import Image from "next/image";
import { Loader2, Upload, X, Star } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { TIPOS_PRODUCTO } from "@/lib/store/tenax";
import type { Category, Product } from "@/types/store";

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function ProductForm({
  categories,
  product,
  action,
}: {
  categories: Category[];
  product?: Product;
  action: (formData: FormData) => Promise<void>;
}) {
  const [imageUrl, setImageUrl] = useState(product?.image_url ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [gallery, setGallery] = useState<string[]>(product?.gallery ?? []);
  const [galleryUploading, setGalleryUploading] = useState(false);
  const [galleryError, setGalleryError] = useState<string | null>(null);

  const attributesText = Object.entries(product?.attributes ?? {})
    .map(([k, v]) => `${k}: ${v}`)
    .join("\n");

  /** Sube un archivo al bucket de imágenes y devuelve su URL pública. */
  async function subir(file: File): Promise<string> {
    const supabase = createSupabaseBrowserClient();
    const ext = file.name.split(".").pop() || "jpg";
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage.from("product-images").upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });
    if (error) throw error;
    return supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
  }

  async function onGallery(files: FileList) {
    setGalleryUploading(true);
    setGalleryError(null);
    const nuevas: string[] = [];
    let fallos = 0;
    for (const f of Array.from(files)) {
      try {
        nuevas.push(await subir(f));
      } catch {
        fallos++;
      }
    }
    setGallery((g) => [...g, ...nuevas]);
    if (fallos) setGalleryError(`${fallos} foto(s) no se pudieron subir. Intente de nuevo.`);
    setGalleryUploading(false);
  }

  /** Convierte una foto de la galería en la principal (la principal pasa a la galería). */
  function hacerPrincipal(url: string) {
    setGallery((g) => [...g.filter((u) => u !== url), ...(imageUrl ? [imageUrl] : [])]);
    setImageUrl(url);
  }

  async function onImage(file: File) {
    setUploading(true);
    setUploadError(null);
    try {
      setImageUrl(await subir(file));
    } catch {
      setUploadError("No se pudo subir la imagen. Intente de nuevo.");
    } finally {
      setUploading(false);
    }
  }

  const field =
    "w-full rounded-sm border border-stone-beige bg-white px-3 py-2.5 text-sm text-ink focus:border-ink focus:outline-none";
  const label = "mb-1 block text-sm text-charcoal";

  return (
    <form
      action={async (fd) => {
        setSaving(true);
        await action(fd);
        setSaving(false);
      }}
      className="grid gap-6 lg:grid-cols-[1fr_320px]"
    >
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className={label}>
            Nombre
          </label>
          <input
            id="name"
            name="name"
            required
            defaultValue={product?.name}
            onChange={(e) => {
              if (!product) setSlug(slugify(e.target.value));
            }}
            className={field}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="slug" className={label}>
              Slug (URL)
            </label>
            <input
              id="slug"
              name="slug"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="sku" className={label}>
              Código / SKU
            </label>
            <input id="sku" name="sku" defaultValue={product?.sku ?? ""} className={field} />
          </div>
        </div>

        <div>
          <label htmlFor="category_id" className={label}>
            Marca
          </label>
          <select
            id="category_id"
            name="category_id"
            defaultValue={product?.category_id ?? ""}
            className={field}
          >
            <option value="">Sin marca</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="tenax_category" className={label}>
            Tipo
          </label>
          <select
            id="tenax_category"
            name="tenax_category"
            defaultValue={product?.tenax_category ?? ""}
            className={field}
          >
            <option value="">Sin tipo</option>
            {TIPOS_PRODUCTO.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-mineral">
            Accesorio, o la categoría del producto si es Tenax (Adhesivos, Selladores…).
          </p>
        </div>

        <div>
          <label htmlFor="description" className={label}>
            Descripción
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            defaultValue={product?.description ?? ""}
            className={`${field} resize-y`}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="price" className={label}>
              Precio
            </label>
            <input
              id="price"
              name="price"
              type="number"
              min="0"
              step="0.01"
              required
              defaultValue={product?.price ?? 0}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="compare_at_price" className={label}>
              Precio regular (antes)
            </label>
            <input
              id="compare_at_price"
              name="compare_at_price"
              type="number"
              min="0"
              step="0.01"
              defaultValue={product?.compare_at_price ?? ""}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="currency" className={label}>
              Moneda
            </label>
            <select
              id="currency"
              name="currency"
              defaultValue={product?.currency ?? "CRC"}
              className={field}
            >
              <option value="CRC">CRC (₡)</option>
              <option value="USD">USD ($)</option>
            </select>
          </div>
        </div>

        <label className="flex items-start gap-2 rounded-sm border border-stone-beige bg-white p-3 text-sm text-charcoal">
          <input
            type="checkbox"
            name="on_sale"
            defaultChecked={
              product ? product.compare_at_price != null && product.compare_at_price >= product.price : false
            }
            className="mt-0.5 h-4 w-4 accent-ink"
          />
          <span>
            <span className="font-medium text-ink">En oferta</span>
            <span className="block text-xs text-mineral">
              Marca el producto como oferta: en la tienda se muestra una etiqueta «Oferta» y el «Precio
              regular» tachado. Completá el «Precio regular (antes)» arriba, mayor que el precio actual.
            </span>
          </span>
        </label>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="stock" className={label}>
              Stock
            </label>
            <input
              id="stock"
              name="stock"
              type="number"
              min="0"
              step="1"
              defaultValue={product?.stock ?? 0}
              className={field}
            />
          </div>
          <label className="flex items-end gap-2 pb-2 text-sm text-charcoal">
            <input
              type="checkbox"
              name="available"
              defaultChecked={product ? product.available : true}
              className="h-4 w-4 accent-ink"
            />
            Disponible
          </label>
          <label className="flex items-end gap-2 pb-2 text-sm text-charcoal">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={product?.featured ?? false}
              className="h-4 w-4 accent-ink"
            />
            Destacado
          </label>
        </div>

        <div>
          <label htmlFor="attributes" className={label}>
            Atributos (uno por línea, formato «clave: valor»)
          </label>
          <textarea
            id="attributes"
            name="attributes"
            rows={4}
            defaultValue={attributesText}
            placeholder={"material: Cuarcita\ncolor: Beige\nformato: 60x60"}
            className={`${field} resize-y font-mono text-xs`}
          />
        </div>
      </div>

      <aside className="space-y-4">
        <div className="rounded-sm border border-stone-beige bg-white p-4">
          <p className={label}>Imagen principal</p>
          <div className="relative mb-3 aspect-square overflow-hidden rounded-sm bg-stone-beige">
            {imageUrl ? (
              <Image src={imageUrl} alt="Vista previa" fill sizes="320px" className="object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-mineral">
                Sin imagen
              </div>
            )}
          </div>
          <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-sm border border-ink px-3 py-2 text-sm text-ink hover:bg-ink hover:text-ivory">
            {uploading ? (
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
            ) : (
              <Upload aria-hidden="true" className="h-4 w-4" />
            )}
            {uploading ? "Subiendo…" : "Subir imagen"}
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onImage(f);
              }}
            />
          </label>
          {uploadError && <p className="mt-2 text-xs text-[#a03826]">{uploadError}</p>}
          <input type="hidden" name="image_url" value={imageUrl} />
        </div>

        <div className="rounded-sm border border-stone-beige bg-white p-4">
          <p className={label}>Más fotos ({gallery.length})</p>
          {gallery.length > 0 && (
            <ul className="mb-3 grid grid-cols-3 gap-2">
              {gallery.map((url) => (
                <li key={url} className="group relative aspect-square overflow-hidden rounded-sm bg-stone-beige">
                  <Image src={url} alt="Foto de galería" fill sizes="110px" className="object-cover" />
                  <div className="absolute inset-x-0 top-0 flex justify-between p-1">
                    <button
                      type="button"
                      onClick={() => hacerPrincipal(url)}
                      title="Usar como imagen principal"
                      aria-label="Usar como imagen principal"
                      className="rounded-sm bg-white/90 p-1 text-ink hover:bg-white"
                    >
                      <Star aria-hidden="true" className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setGallery((g) => g.filter((u) => u !== url))}
                      title="Quitar foto"
                      aria-label="Quitar foto"
                      className="rounded-sm bg-white/90 p-1 text-[#a03826] hover:bg-white"
                    >
                      <X aria-hidden="true" className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-sm border border-ink px-3 py-2 text-sm text-ink hover:bg-ink hover:text-ivory">
            {galleryUploading ? (
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
            ) : (
              <Upload aria-hidden="true" className="h-4 w-4" />
            )}
            {galleryUploading ? "Subiendo…" : "Agregar fotos"}
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.length) onGallery(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
          <p className="mt-2 text-xs text-mineral">
            Podés elegir varias a la vez. ★ la pasa a principal, ✕ la quita.
          </p>
          {galleryError && <p className="mt-2 text-xs text-[#a03826]">{galleryError}</p>}
          <input type="hidden" name="gallery" value={gallery.join("\n")} />
        </div>

        <button
          type="submit"
          disabled={saving || uploading || galleryUploading}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-ink px-6 py-3 text-sm font-medium text-ivory hover:bg-charcoal disabled:opacity-60"
        >
          {saving && <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />}
          Guardar producto
        </button>
      </aside>
    </form>
  );
}
