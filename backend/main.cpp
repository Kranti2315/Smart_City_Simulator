
#include <iostream>
#include <vector>

#include "Emergency.h"
#include "Vehicle.h"
#include "Graph.h"
#include "PriorityQueue.h"

using namespace std;

struct PathResult {
    int distance;
    vector<string> path;
};

PathResult shortestPath(
    Graph &graph,
    string source,
    string destination
);

int main() {

    Graph city;

    vector<Emergency> emergencies;
    vector<Vehicle> vehicles;

    // CITY ROAD NETWORK

    city.addEdge("Shivajinagar", "Deccan", 3);
    city.addEdge("Shivajinagar", "Kothrud", 7);
    city.addEdge("Shivajinagar", "Aundh", 6);
    city.addEdge("Deccan", "Kothrud", 4);
    city.addEdge("Deccan", "Swargate", 5);
    city.addEdge("Kothrud", "Baner", 8);
    city.addEdge("Aundh", "Baner", 3);
    city.addEdge("Baner", "Hinjewadi", 6);
    city.addEdge("Swargate", "Hadapsar", 7);
    city.addEdge("Hadapsar", "Kharadi", 5);
    city.addEdge("Baner", "Kharadi", 12);
    city.addEdge("Deccan", "Hadapsar", 11);

    // VEHICLES

    vehicles.emplace_back(101, "Ambulance", "Shivajinagar");
    vehicles.emplace_back(102, "Ambulance", "Hadapsar");
    vehicles.emplace_back(103, "Fire Brigade", "Kothrud");
    vehicles.emplace_back(104, "Fire Brigade", "Baner");
    vehicles.emplace_back(105, "Police", "Swargate");
    vehicles.emplace_back(106, "Police", "Aundh");

    // EMERGENCIES

    emergencies.emplace_back(1, "Medical", "Kharadi", 5);
    emergencies.emplace_back(2, "Fire", "Baner", 5);
    emergencies.emplace_back(3, "Accident", "Swargate", 4);
    emergencies.emplace_back(4, "Crime", "Aundh", 3);

    // PRIORITY QUEUE

    PriorityManager manager;

    for (auto &e : emergencies) {
        manager.addEmergency(e);
    }

    cout << "\n====================================\n";
    cout << "       SMART CITY 360 SYSTEM        \n";
    cout << "====================================\n";

    cout << "\nCity locations: "
         << city.getLocations().size() << endl;

    cout << "Available vehicles: "
         << vehicles.size() << endl;

    cout << "Registered emergencies: "
         << emergencies.size() << endl;

    // PRIORITY DEMONSTRATION

    cout << "\n--- EMERGENCY PRIORITY QUEUE ---\n";

    while (!manager.empty()) {
        Emergency e = manager.getNextEmergency();

        cout << "ID: " << e.id
             << " | Type: " << e.type
             << " | Location: " << e.location
             << " | Severity: " << e.severity
             << endl;
    }

    // DIJKSTRA DEMONSTRATION

    cout << "\n--- SHORTEST ROUTE ---\n";

    PathResult result = shortestPath(
        city,
        "Shivajinagar",
        "Kharadi"
    );

    if (result.distance != -1) {
        cout << "Shortest distance: "
             << result.distance << " km\n";

        cout << "Route: ";

        for (int i = 0; i < result.path.size(); i++) {
            cout << result.path[i];

            if (i != result.path.size() - 1)
                cout << " -> ";
        }

        cout << endl;
    }

    cout << "\nSMART CITY 360 INITIALIZED SUCCESSFULLY!\n";

    return 0;
}