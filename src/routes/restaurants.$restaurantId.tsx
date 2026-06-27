import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/restaurants/$restaurantId")({
  component: RestaurantDetail,
});

function RestaurantDetail() {
  const { restaurantId } = Route.useParams();
  
  return (
    <main className="page-wrap py-10">
      <h1 className="text-3xl font-bold">Restaurant Detail: {restaurantId}</h1>
    </main>
  );
}
