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

#include <napi.h>
#include "lib.h"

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

Napi::Object GetChordProbabilities(const Napi::CallbackInfo &info)
{
    Napi::Env env = info.Env();

    if (info.Length() < 1 || !info[0].IsString())
    {
        Napi::TypeError::New(env, "Expected a string")
            .ThrowAsJavaScriptException();
        return Napi::Object::New(env);
    }

    std::string input = info[0].As<Napi::String>().Utf8Value();
    map<array<string, 2>, long double> probabilities =
        getChordPropablitiesOnCertainChords(input);

    Napi::Object result = Napi::Object::New(env);
    for (const auto &entry : probabilities)
    {
        const string key = entry.first[0] + " -> " + entry.first[1];
        result.Set(Napi::String::New(env, key),
                   Napi::Number::New(env, static_cast<double>(entry.second)));
    }

    return result;
}

Napi::Value GenerateCustomChord(const Napi::CallbackInfo &info)
{
    Napi::Env env = info.Env();

    if (info.Length() < 2 || !info[0].IsString() || !info[1].IsString())
    {
        Napi::TypeError::New(env, "Expected a string")
            .ThrowAsJavaScriptException();
        return env.Undefined();
    }

    std::string input = info[0].As<Napi::String>().Utf8Value();
    std::string chordList = info[1].As<Napi::String>().Utf8Value();

    std::string result = generateNextCustomChord(input, chordList);

    return Napi::String::New(env, result);
}

Napi::Object Init(Napi::Env env, Napi::Object exports)
{
    exports.Set("generateNextChord",
                Napi::Function::New(env, GenerateChord));
    exports.Set("getAllChords", Napi::Function::New(env, GetAllChords));

    exports.Set("validChord", Napi::Function::New(env, ValidChord));

    exports.Set("generateNextCustomChord", Napi::Function::New(env, GenerateCustomChord));
    exports.Set("getChordPropablitiesOnCertainChords",
                Napi::Function::New(env, GetChordProbabilities));

    return exports;
}

NODE_API_MODULE(addon, Init)