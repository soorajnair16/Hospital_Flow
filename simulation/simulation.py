from datetime import datetime, timedelta
from random import randint, uniform


def generate_patient_flow(days: int = 3):
    base = datetime.utcnow()
    events = []
    for hour in range(days * 24):
        timestamp = base + timedelta(hours=hour)
        events.append(
            {
                "timestamp": timestamp.isoformat(),
                "active_patients": randint(18, 65),
                "queue_density": round(uniform(0.2, 0.92), 2),
                "department_load": {
                    "emergency": randint(8, 22),
                    "cardiology": randint(5, 16),
                    "radiology": randint(4, 15),
                },
            }
        )
    return events


def run_simulation():
    flow = generate_patient_flow()
    summary = {
        "generated_at": datetime.utcnow().isoformat(),
        "peak_occupancy": max(event["active_patients"] for event in flow),
        "average_density": round(sum(event["queue_density"] for event in flow) / len(flow), 2),
        "forecast_events": flow[:24],
    }
    return summary


if __name__ == "__main__":
    report = run_simulation()
    print(report)
