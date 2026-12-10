#include <algorithm>
#include <chrono>
#include <iostream>
#include <thread>
using namespace std;

int getCurrentTime() {
    return chrono::system_clock::now().time_since_epoch().count() / 1e9;
}

void delayOneSecond() {
    clock_t start = clock();

    while ((clock() - start) < CLOCKS_PER_SEC) {
    }
}

class TokenBucket {
    int capacity;
    int tokens;
    int refillAmount;
    int refillInterval;
    // refillRate = refillAmount/refillInterval
    int lastRefillTime;

   public:
    int getTokens() const { return tokens; }
    TokenBucket() {
        capacity = 5;
        tokens = 5;
        refillAmount = 2;
        refillInterval = 10;
        lastRefillTime = getCurrentTime();
    }

    void refillBucket() {
        int currentTime = getCurrentTime();
        int timeElapsed = currentTime - lastRefillTime;
        int refillCycles = timeElapsed / refillInterval;

        tokens = min(tokens + refillCycles * refillAmount, capacity);
        lastRefillTime = currentTime - (timeElapsed % refillInterval);
        // cout << "lastRefillTime = " << lastRefillTime << endl;
    }

    bool processsReq() {
        refillBucket();
        if (tokens > 0) {
            tokens--;
            return true;
        }
        return false;
    }
};

int main() {
    TokenBucket rateLimiter;

    for (int i = 0; i < 15; i++) {
        if (rateLimiter.processsReq()) {
            cout << (i + 1) << "- process" << endl;
        } else {
            cout << (i + 1) << "-Rate Limited " << endl;
        }
        cout << "token" << rateLimiter.getTokens() << endl;
        delayOneSecond();
    }
    return 0;
}