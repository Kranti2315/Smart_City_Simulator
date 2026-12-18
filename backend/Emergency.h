#ifndef EMERGENCY_H
#define EMERGENCY_H

#include <string>

using namespace std;

struct Emergency {
    int id;
    string type;
    string location;
    int severity;
    string status;
    int vehicleId;

    Emergency(int i, string t, string l, int s)
        : id(i), type(t), location(l),
          severity(s), status("Pending"), vehicleId(-1) {}
};

#endif