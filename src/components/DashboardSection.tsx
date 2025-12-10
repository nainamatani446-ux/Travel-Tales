import { Button } from "@/components/ui/button";

const trips = [
  { destination: "Varanasi", startDate: "January 1, 2025", endDate: "January 3, 2025", days: "3 days", status: "done" },
  { destination: "Ayodhya", startDate: "January 4, 2025", endDate: "January 5, 2025", days: "2 days", status: "finalizing" },
  { destination: "Mumbai", startDate: "", endDate: "", days: "5 days", status: "upcoming" },
  { destination: "Pune", startDate: "", endDate: "", days: "3 days", status: "upcoming" },
  { destination: "Goa", startDate: "", endDate: "", days: "4 days", status: "upcoming" },
];

const quickLinks = [
  "Destination Guide",
  "Budget and Expenses",
  "Pre-Trip Preparations",
  "Packing List",
  "Travel Bucket List",
];

export const DashboardSection = () => {
  return (
    <section id="dashboard" className="py-20 bg-pink-light relative overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
          <h2 className="text-4xl md:text-6xl font-heading text-primary underline-pink inline-block mb-6 md:mb-0">
            Dashboard
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-foreground font-medium">Year:</span>
            <div className="bg-card px-6 py-2 rounded-full shadow-sm font-semibold text-foreground">
              2025
            </div>
          </div>
        </div>

        {/* Status Legend */}
        <div className="flex flex-wrap gap-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="status-dot status-upcoming" />
            <span className="text-foreground text-sm">Upcoming</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="status-dot status-finalizing" />
            <span className="text-foreground text-sm">Finalizing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="status-dot status-done" />
            <span className="text-foreground text-sm">Done</span>
          </div>
        </div>

        {/* Dashboard Table */}
        <div className="bg-card rounded-3xl shadow-card overflow-hidden mb-12">
          {/* Table Header */}
          <div className="bg-primary text-primary-foreground grid grid-cols-5 gap-4 p-4 font-semibold text-sm uppercase tracking-wide">
            <div>Destination</div>
            <div>Start Date</div>
            <div>End Date</div>
            <div className="text-center">Days</div>
            <div className="text-center">Status</div>
          </div>

          {/* Table Rows */}
          {trips.map((trip, index) => (
            <div
              key={trip.destination}
              className={`grid grid-cols-5 gap-4 p-4 items-center border-b border-border last:border-b-0 hover:bg-pink-light/30 transition-colors ${
                index % 2 === 0 ? "bg-card" : "bg-sage-light/30"
              }`}
            >
              <div className="font-medium text-foreground">{trip.destination}</div>
              <div className="text-muted-foreground text-sm">{trip.startDate || "—"}</div>
              <div className="text-muted-foreground text-sm">{trip.endDate || "—"}</div>
              <div className="text-center text-foreground">{trip.days}</div>
              <div className="flex justify-center">
                <div className={`status-dot status-${trip.status}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-4">
          {quickLinks.map((link) => (
            <Button key={link} variant="pill" className="text-sm">
              {link}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
};
