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

#include <napi.h>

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

int decimalPlaces(double number)
{
    int count = 0;

    while (std::abs(number - std::round(number)) > 1e-9)
    {
        number *= 10;
        count++;
    }

    return count;
}

vector<string> split(const string &line, const char splitter = ' ')
{
    vector<string> returnVector;
    string tempString;

    for (int i = 0; i < line.size(); i++)
    {
        if (line[i] == splitter || line[i] == '\n')
        {
            if (!tempString.empty())
            {
                returnVector.push_back(tempString);
                tempString.clear();
            }
        }
        else
        {
            tempString += line[i];
        }
    }

    // Add the final word
    if (!tempString.empty())
    {
        returnVector.push_back(tempString);
    }

    return returnVector;
}

string getLastChord(const string &line)
{
    vector<string> splitLine = split(line);
    return splitLine[splitLine.size() - 1];
}

vector<vector<string>> readFile()
{
    ifstream inFile("cpp/tempChords.txt");

    if (!inFile)
    {

        cout << "TempChords.txt not found\n";
        exit(1);
    }

    vector<string> lines;
    vector<vector<string>> splitList;

    string line;
    int count = 0;
    while (getline(inFile, line))
    {
        if (!line.empty() && line[0] == ' ')
        {
            line.erase(0, 1);
        }
        lines.push_back(line);
        splitList.push_back(split(line));
        ++count;
        if (count % 100000 == 0)
        {
            cout << "read " << count << " lines\n";
        }
    }
    return splitList;
}

std::map<std::string, std::map<std::string, double>> PossibleNextCoords()
{
    map<array<string, 2>, unsigned> chordPairCount;
    map<string, map<string, double>> chordPairProbablities;
    map<string, unsigned> singleChordCount;

    static vector<vector<string>> splitList = readFile();
    unsigned long long total_chords = 0;
    for (int i = 0; i < splitList.size(); i++)
    {
        for (int j = 1; j < splitList[i].size(); j++)
        {
            array<string, 2> temp = {splitList[i][j - 1], splitList[i][j]};
            chordPairCount[temp]++;
        }
        for (int j = 0; j < splitList[i].size(); j++)
        {
            singleChordCount[splitList[i][j]]++;
            total_chords++;
        }
    }

    for (auto it = chordPairCount.begin(); it != chordPairCount.end(); ++it)
    {
        for (auto jt = singleChordCount.begin(); jt != singleChordCount.end(); ++jt)
        {
            if (it->first[0] == jt->first)
            {
                chordPairProbablities[it->first[0]][it->first[1]] = (double)it->second / (double)jt->second;
            }
        }
    }

    return chordPairProbablities;
}

string generateNextChord(const string &inputChords)
{

    static std::map<std::string, std::map<std::string, double>> Chords = PossibleNextCoords();
    map<string, double> possibleNextCoords = Chords[getLastChord(inputChords)];

    std::vector<std::string> chords;
    std::vector<double> weights;

    for (const auto &probability : possibleNextCoords)
    {
        chords.push_back(probability.first);
        weights.push_back(probability.second);
    }

    std::discrete_distribution<> dist(weights.begin(), weights.end());

    std::mt19937 gen(std::random_device{}());
    std::string selectedChord = chords[dist(gen)];

    return selectedChord;
}

vector<string> getAllChords()
{
    static vector<vector<string>> chords = readFile();
    static set<string> retrunChords;

    if (retrunChords.empty())
    {
        for (vector<string> &chord : chords)
        {
            for (string &c : chord)
            {
                retrunChords.insert(c);
            }
        }
    }

    static vector<string> returnVector(retrunChords.begin(), retrunChords.end());
    std::sort(returnVector.begin(), returnVector.end());
    return returnVector;
}

bool validChord(string &chords)
{
    static vector<string> allChords = getAllChords();
    vector<string> inputChord = split(chords);

    for (const string &c : inputChord)
    {
        bool found = std::find(allChords.begin(),
                               allChords.end(),
                               c) != allChords.end();
        // cout << c << " -> " << (found ? "FOUND" : "NOT FOUND") << "\n";
        if (!found)
            return false;
    }
    return true;
}

Napi::Value GenerateChord(const Napi::CallbackInfo &info)
{
    Napi::Env env = info.Env();

    if (info.Length() < 1 || !info[0].IsString())
    {
        Napi::TypeError::New(env, "Expected a string")
            .ThrowAsJavaScriptException();
        return env.Undefined();
    }

    std::string input = info[0].As<Napi::String>().Utf8Value();

    std::string result = generateNextChord(input);

    return Napi::String::New(env, result);
}

Napi::Array GetAllChords(const Napi::CallbackInfo &info)
{
    Napi::Env env = info.Env();
    vector<string> chords = getAllChords();
    Napi::Array result = Napi::Array::New(env, chords.size());
    for (size_t i = 0; i < chords.size(); i++)
    {
        result.Set(i, Napi::String::New(env, chords[i]));
    }
    return result;
}

Napi::Boolean ValidChord(const Napi::CallbackInfo &info)
{
    Napi::Env env = info.Env();

    if (info.Length() < 1 || !info[0].IsString())
    {
        Napi::TypeError::New(env, "Expected a string")
            .ThrowAsJavaScriptException();
        return Napi::Boolean::New(env, false);
    }

    std::string input = info[0].As<Napi::String>().Utf8Value();

    bool result = validChord(input);

    return Napi::Boolean::New(env, result);
}

Napi::Object Init(Napi::Env env, Napi::Object exports)
{
    exports.Set("generateNextChord",
                Napi::Function::New(env, GenerateChord));
    exports.Set("getAllChords", Napi::Function::New(env, GetAllChords));

    exports.Set("validChord", Napi::Function::New(env, ValidChord));

    return exports;
}

NODE_API_MODULE(addon, Init)