import { useParams } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Product Detail</h1>
      <p className="text-muted-foreground">
        Viewing product: <span className="font-mono">{id}</span>
      </p>
    </div>
  );
}
