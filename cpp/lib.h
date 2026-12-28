#pragma once
#include <fstream>
#include <iostream>
#include <string>
#include <vector>
#include <map>
#include <array>
#include <iomanip>
#include <random>
#include <algorithm>
#include <cmath>
#include <cstdlib>
#include <set>
#include <sstream>

using std::array;
using std::cin;
using std::cout;
using std::fixed;
using std::getline;
using std::ifstream;
using std::map;
using std::min_element;
using std::ofstream;
using std::pow;
using std::set;
using std::setprecision;
using std::string;
using std::vector;
using std::istringstream;

string generateNextChord(const string &inputChords);

vector<string> getAllChords();

bool validChord(string &chords);

string generateNextCustomChord(const string &inputChords, const string &inputChordsList);

map<array<string, 2>, long double> getChordPropablitiesOnCertainChords(string& chords);