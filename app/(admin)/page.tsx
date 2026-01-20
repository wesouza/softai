import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s | Painel",
    default: "Painel",
  },
};

export default function Page() {
  return (
    <div>
      <h3>Page</h3>
    </div>
  );
}
