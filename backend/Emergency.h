
#ifndef EMERGENCY_H
#define EMERGENCY_H

#include <string>
#include <vector>
using namespace std;

struct Emergency {
    int id;
    string type;
    string location;
    int severity;
    string status;
    int assignedVehicle;
    vector<string> route;

    Emergency(int i, string t, string loc, int s) {
        id = i;
        type = t;
        location = loc;
        severity = s;
        status = "Pending";
        assignedVehicle = -1;
    }
};

#endif
