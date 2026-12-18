
#include "Graph.h"
#include <queue>
#include <limits>
#include <algorithm>

struct PathResult {
    int distance;
    vector<string> path;
};

PathResult shortestPath(
    Graph &graph,
    string source,
    string destination
) {
    const int INF = numeric_limits<int>::max();

    unordered_map<string, int> dist;
    unordered_map<string, string> parent;

    for (auto &node : graph.adj) {
        dist[node.first] = INF;
    }

    if (!dist.count(source) || !dist.count(destination)) {
        return {-1, {}};
    }

    priority_queue<
        pair<int, string>,
        vector<pair<int, string>>,
        greater<pair<int, string>>
    > pq;

    dist[source] = 0;
    pq.push({0, source});

    while (!pq.empty()) {
        auto current = pq.top();
        pq.pop();

        int d = current.first;
        string node = current.second;

        if (d > dist[node]) continue;

        if (node == destination) break;

        for (auto &edge : graph.adj[node]) {
            string next = edge.first;
            int weight = edge.second;

            if (d + weight < dist[next]) {
                dist[next] = d + weight;
                parent[next] = node;
                pq.push({dist[next], next});
            }
        }
    }

    if (dist[destination] == INF) {
        return {-1, {}};
    }

    vector<string> path;
    string current = destination;

    while (current != source) {
        path.push_back(current);
        current = parent[current];
    }

    path.push_back(source);
    reverse(path.begin(), path.end());

    return {dist[destination], path};
}