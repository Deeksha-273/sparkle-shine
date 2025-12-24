#include <iostream>
using namespace std;
int main() {
    long long n, m, a;
    cin >> n >> m >> a;
    long long lenstones = (n + a - 1) / a;
    long long widthstones = (m + a - 1) / a;
    cout << lenstones * widthstones << endl;
    return 0;
}