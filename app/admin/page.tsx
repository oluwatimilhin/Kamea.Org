"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useMemo, useRef, useState } from "react";
import { ArrowLeft, PackagePlus, RotateCcw, Trash2 } from "lucide-react";
import { categories } from "@/data/categories";
import { Product } from "@/types";
import { formatPrice } from "@/lib/currency";
import { useCatalog } from "@/context/CatalogContext";

const MAX_IMAGE_SIZE = 4 * 1024 * 1024;
const fallbackImage = "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85";
const blankProduct = { name: "", price: "", category: categories[0].slug, description: "", image: "", colors: "", stockStatus: "In stock" as Product["stockStatus"], featured: false };

function readImageFile(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Unable to read this image."));
    reader.onerror = () => reject(new Error("Unable to read this image."));
    reader.readAsDataURL(file);
  });
}

export default function AdminPage() {
  const { products, addProduct, removeProduct, resetProducts } = useCatalog();
  const [form, setForm] = useState(blankProduct);
  const [message, setMessage] = useState("");
  const [imageLoading, setImageLoading] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      event.target.value = "";
      setForm(current => ({ ...current, image: "" }));
      return setMessage("Choose an image file.");
    }
    if (file.size > MAX_IMAGE_SIZE) {
      event.target.value = "";
      setForm(current => ({ ...current, image: "" }));
      return setMessage("Choose an image smaller than 4 MB.");
    }
    setMessage("");
    setImageLoading(true);
    try {
      const image = await readImageFile(file);
      setForm(current => ({ ...current, image }));
    } catch (error) {
      event.target.value = "";
      setForm(current => ({ ...current, image: "" }));
      setMessage(error instanceof Error ? error.message : "Unable to read this image.");
    } finally {
      setImageLoading(false);
    }
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = form.name.trim();
    const price = Number(form.price);
    if (imageLoading) return setMessage("Please wait for the image to finish loading.");
    if (!name || !price || !form.description.trim()) return setMessage("Add a product name, price, and description.");
    const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}-${Date.now().toString().slice(-5)}`;
    const product: Product = {
      id: `admin-${Date.now()}`,
      name,
      slug,
      description: form.description.trim(),
      price,
      category: form.category,
      images: [form.image || fallbackImage],
      colors: form.colors.split(",").map(color => color.trim()).filter(Boolean),
      stockStatus: form.stockStatus,
      featured: form.featured,
      specifications: [],
    };
    try {
      await addProduct(product);
      setForm(blankProduct);
      if (imageInputRef.current) imageInputRef.current.value = "";
      setMessage(`${name} was added to the catalog.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to save product.");
    }
  };

  const remove = async (id: string, name: string) => { if (window.confirm(`Remove ${name} from the catalog?`)) { try { await removeProduct(id); setMessage(`${name} was removed.`); } catch (error) { setMessage(error instanceof Error ? error.message : "Unable to remove product."); } } };
  const reset = async () => { if (window.confirm("Reset the catalog to the original demo products?")) { try { await resetProducts(); setMessage("The demo catalog has been restored."); } catch (error) { setMessage(error instanceof Error ? error.message : "Unable to reset catalogue."); } } };
  const featuredCount = useMemo(() => products.filter(product => product.featured).length, [products]);

  return <main className="min-h-screen bg-[#f5efe6] py-10 sm:py-14"><div className="container-shell"><div className="flex flex-col justify-between gap-5 border-b border-[#dfd4c7] pb-8 sm:flex-row sm:items-end"><div><Link href="/" className="mb-6 inline-flex items-center gap-2 text-xs font-semibold"><ArrowLeft size={14}/> View storefront</Link><p className="eyebrow">Kamea admin</p><h1 className="mt-3 font-serif text-5xl">Product catalogue</h1><p className="mt-4 max-w-lg text-sm leading-6 text-[#735f4c]">Add and remove products from this browser’s catalogue. This prototype uses local storage; connect a database and authentication before using it for a live multi-user store.</p></div><div className="flex gap-6 text-sm"><div><strong className="block font-serif text-3xl">{products.length}</strong><span className="text-[#8d7863]">Products</span></div><div><strong className="block font-serif text-3xl">{featuredCount}</strong><span className="text-[#8d7863]">Featured</span></div></div></div><div className="mt-8 grid gap-8 lg:grid-cols-[.75fr_1.25fr]"><form onSubmit={submit} className="h-fit bg-[#faf8f4] p-6 sm:p-8"><div className="flex items-center gap-3"><PackagePlus size={19} className="text-[#795c46]"/><h2 className="font-serif text-2xl">Add a product</h2></div><div className="mt-6 space-y-4"><AdminField label="Product name" value={form.name} onChange={value => setForm({ ...form, name: value })}/><AdminField label="Price (GHS)" type="number" value={form.price} onChange={value => setForm({ ...form, price: value })}/><label className="block"><span className="mb-2 block text-xs font-semibold text-[#735f4c]">Category</span><select value={form.category} onChange={event => setForm({ ...form, category: event.target.value })} className="w-full border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none">{categories.map(category => <option key={category.slug} value={category.slug}>{category.name}</option>)}</select></label><label className="block"><span className="mb-2 block text-xs font-semibold text-[#735f4c]">Product image (optional)</span><input ref={imageInputRef} type="file" accept="image/*" onChange={handleImageChange} className="w-full border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none file:mr-3 file:border-0 file:bg-[#f5efe6] file:px-3 file:py-2 file:text-xs file:font-semibold"/><span className="mt-2 block text-xs text-[#8d7863]">Choose an image from your device. Maximum size: 4 MB.</span>{form.image && <div className="mt-3 flex items-center gap-3"><img src={form.image} alt="Selected product preview" className="h-16 w-16 object-cover"/><span className="text-xs text-[#735f4c]">{imageLoading ? "Loading image…" : "Image selected"}</span></div>}</label><AdminField label="Colours, separated by commas" value={form.colors} onChange={value => setForm({ ...form, colors: value })}/><label className="block"><span className="mb-2 block text-xs font-semibold text-[#735f4c]">Description</span><textarea required rows={4} value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} className="w-full resize-none border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none focus:border-[#795c46]"/></label><label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={form.featured} onChange={event => setForm({ ...form, featured: event.target.checked })} className="accent-[#795c46]"/> Show as featured</label><button className="w-full bg-[#463528] py-4 text-sm font-bold text-white hover:bg-[#795c46]">Add product</button>{message && <p role="status" className="bg-[#f5efe6] p-3 text-xs leading-5">{message}</p>}</div></form><section className="bg-[#faf8f4] p-6 sm:p-8"><div className="flex items-center justify-between gap-4"><div><p className="eyebrow">Current catalogue</p><h2 className="mt-2 font-serif text-2xl">Manage products</h2></div><button onClick={reset} className="flex items-center gap-2 text-xs font-bold text-[#735f4c] hover:text-[#463528]"><RotateCcw size={14}/> Reset demo data</button></div><div className="mt-6 divide-y divide-[#e9e1d7]">{products.map(product => <div className="flex items-center gap-4 py-4" key={product.id}><div className="h-14 w-14 shrink-0 bg-[#e8dccb]" style={{ backgroundImage: `url(${product.images[0]})`, backgroundPosition: "center", backgroundSize: "cover" }}/><div className="min-w-0 flex-1"><p className="truncate font-serif text-lg">{product.name}</p><p className="mt-1 text-xs capitalize text-[#8d7863]">{product.category.replace("-", " ")} · {formatPrice(product.price)}{product.featured ? " · Featured" : ""}</p></div><button onClick={() => remove(product.id, product.name)} aria-label={`Remove ${product.name}`} className="p-2 text-[#8d7863] hover:text-red-700"><Trash2 size={17}/></button></div>)}</div></section></div></div></main>;
}

function AdminField({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (value: string) => void; type?: string }) { return <label className="block"><span className="mb-2 block text-xs font-semibold text-[#735f4c]">{label}</span><input type={type} required={label !== "Colours, separated by commas"} value={value} onChange={event => onChange(event.target.value)} className="w-full border border-[#dfd4c7] bg-transparent px-3 py-3 text-sm outline-none focus:border-[#795c46]"/></label>; }
