import CustomUnitBuilder from "./components/custom-unit-builder";

export default function AdminPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 font-headline">
        Admin Panel
      </h1>
      <div className="max-w-2xl mx-auto">
        <CustomUnitBuilder />
      </div>
    </div>
  );
}
