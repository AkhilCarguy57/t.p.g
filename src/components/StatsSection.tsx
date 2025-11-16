import AnimatedCounter from "./AnimatedCounter";

const StatsSection = () => {
  const stats = [
    { value: 10, suffix: "+", label: "Businesses Served" },
    { value: 15, suffix: "+", label: "Client Projects" },
    { value: 10, suffix: "+", label: "Hours Saved Weekly" },
    { value: 5, suffix: "x", label: "Average Return" },
  ];

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              <p className="mt-2 text-sm md:text-base text-muted-foreground font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
