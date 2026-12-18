
#ifndef PRIORITY_QUEUE_H
#define PRIORITY_QUEUE_H

#include "Emergency.h"
#include <queue>
#include <vector>

struct EmergencyComparator {
    bool operator()(
        const Emergency &a,
        const Emergency &b
    ) const {
        if (a.severity == b.severity) {
            return a.id > b.id;
        }

        return a.severity < b.severity;
    }
};

class PriorityManager {
private:
    priority_queue<
        Emergency,
        vector<Emergency>,
        EmergencyComparator
    > pq;

public:
    void addEmergency(Emergency e) {
        pq.push(e);
    }

    bool empty() {
        return pq.empty();
    }

    int size() {
        return static_cast<int>(pq.size());
    }

    Emergency getNextEmergency() {
        Emergency e = pq.top();
        pq.pop();
        return e;
    }
};

#endif