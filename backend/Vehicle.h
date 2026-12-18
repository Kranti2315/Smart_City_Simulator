#ifndef VEHICLE_H
#define VEHICLE_H

#include <string>
using namespace std;

struct Vehicle {
    int id;
    string type;
    string location;
    bool available;

    Vehicle(int i, string t, string loc) {
        id = i;
        type = t;
        location = loc;
        available = true;
    }
};

#endif
