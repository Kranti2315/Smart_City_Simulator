
#ifndef GRAPH_H
#define GRAPH_H

#include <iostream>
#include <vector>
#include <unordered_map>
#include <string>

using namespace std;

class Graph {
public:
    unordered_map<string, vector<pair<string, int>>> adj;

    void addEdge(string u, string v, int distance) {
        adj[u].push_back({v, distance});
        adj[v].push_back({u, distance});
    }

    vector<string> getLocations() {
        vector<string> locations;

        for (auto &node : adj) {
            locations.push_back(node.first);
        }

        return locations;
    }
};

#endif
