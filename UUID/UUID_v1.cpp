#include <bitset>
#include <chrono>
#include <iostream>
using namespace std;

const long long TIME_BETWEEN_15_OCT_1582_TO_1_JAN_1970 = 122192928000000000;
long long prevTime = -1;
int sequenceNumber = 0;

string binaryToHex(string input) {
    string output;
    int n = input.size();
    for (int i = 0; i < n; i += 4) {
        string nibble = input.substr(i, 4);

        int digit = stoi(nibble, NULL, 2);

        char hexDigit;

        if (digit < 10) {
            hexDigit = '0' + digit;
        } else {
            hexDigit = 'a' + (digit - 10);
        }
        output += hexDigit;
    }
    return output;
}

string uuidV1() {
    string parts[5];

    long long currentTime =
        chrono::system_clock::now().time_since_epoch().count();
    currentTime /= 100;
    currentTime += TIME_BETWEEN_15_OCT_1582_TO_1_JAN_1970;

    string first60Bits = bitset<60>(currentTime).to_string();

    string hexTime = binaryToHex(first60Bits);

    cout << "hexTime: " << hexTime << endl;

    parts[0] = hexTime.substr(7, 8);
    parts[1] = hexTime.substr(3, 4);
    string version = "1";
    parts[2] = version + hexTime.substr(0, 3);

    cout << "part0: " << parts[0] << " part1: " << parts[1]
         << " part2: " << parts[2] << endl;

    string variant = "10";
    if (currentTime == prevTime) {
        sequenceNumber++;
    } else {
        sequenceNumber = 0;
    }
    prevTime = currentTime;

    string clockSequence;

    if (variant.length() == 1) {
        clockSequence = bitset<15>(sequenceNumber).to_string();
    } else if (variant.length() == 2) {
        clockSequence = bitset<14>(sequenceNumber).to_string();
    } else {
        clockSequence = bitset<13>(sequenceNumber).to_string();
    }

    parts[3] = binaryToHex(variant + clockSequence);
}

int main() {
    uuidV1();
    return 0;
}
