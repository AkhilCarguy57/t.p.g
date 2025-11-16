import { useEffect } from "react";

export default function CalendarCard() {
  useEffect(() => {
    // Load Calendly script once
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const openCalendly = () => {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({
        url: "https://calendly.com/yourname/event", // replace with your link
      });
    }
  };

  return (
    <section>
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <Card>
              <CardContent>
                <div className="text-center cursor-pointer" onClick={openCalendly}>
                  <h3 className="text-lg font-semibold">Calendar</h3>
                  <p className="text-xs text-muted-foreground mt-6">
                    Click to schedule a meeting
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
