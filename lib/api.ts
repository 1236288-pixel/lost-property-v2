const GAS_URL = process.env.NEXT_PUBLIC_GAS_URL!;

export type Item = {
  id: string;
  date: string;
  name: string;
  desc: string;
  found: string;
  storage: string;
  status: string;
};

export async function getItems(): Promise<Item[]> {
  const res = await fetch(GAS_URL, { cache: "no-store" });
  return res.json();
}

export async function registerItem(data: {
  name: string;
  desc: string;
  found: string;
  storage: string;
}) {
  await fetch(GAS_URL, {
    method: "POST",
    body: JSON.stringify(data),
  });
}