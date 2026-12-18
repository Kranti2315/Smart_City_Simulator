#ifndef PRIORITYQUEUE_H
#define PRIORITYQUEUE_H

#include "Emergency.h"
#include <queue>

struct CompareEmergency {
    bool operator()(const Emergency& a,
                    const Emergency& b) const {
        return a.severity < b.severity;
    }
};

class EmergencyPriorityQueue {
private:
    priority_queue<Emergency,
                   vector<Emergency>,
                   CompareEmergency> pq;

public:
    void push(Emergency e) {
        pq.push(e);
    }

    Emergency top() {
        return pq.top();
    }

    void pop() {
        if (!pq.empty()) pq.pop();
    }

    bool empty() {
        return pq.empty();
    }

    int size() {
        return static_cast<int>(pq.size());
    }
};

#endif