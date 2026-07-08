import { PreferenceDashboard } from "@/components/PreferenceDashboard";

export default function PreferencesPage() {
  return (
    <section className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Your Preferences</h1>

        <p className="mt-3 text-gray-400">
          See what movies, genres, and interactions are influencing your
          recommendations.
        </p>
      </div>

      <PreferenceDashboard />
    </section>
  );
}