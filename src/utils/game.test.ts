import assert from "node:assert/strict";
import { test } from "node:test";
import { identifyGame } from "./game.ts";

test("Epic Unity DLL: store folder name, Unity exe for the icon", () => {
  assert.deepEqual(identifyGame("G:\\Epic Games\\Inside\\INSIDE_Data\\Managed\\Assembly-CSharp-firstpass.dll"), {
    name: "Inside",
    unityExe: "G:\\Epic Games\\Inside\\INSIDE.exe",
  });
});

test("Steam library folder wins over the Unity name", () => {
  const info = identifyGame("D:\\SteamLibrary\\steamapps\\common\\Hollow Knight\\hollow_knight_Data\\Managed\\Assembly-CSharp.dll");
  assert.equal(info.name, "Hollow Knight");
  assert.equal(info.unityExe, "D:\\SteamLibrary\\steamapps\\common\\Hollow Knight\\hollow_knight.exe");
});

test("Unity game outside a store library", () => {
  assert.equal(identifyGame("D:\\Games\\Limbo\\Limbo_Data\\Managed\\x.dll").name, "Limbo");
});

test("anything else falls back to the parent folder", () => {
  assert.deepEqual(identifyGame("D:\\Games\\Other\\game.exe"), { name: "Other", unityExe: null });
});

test("forward-slash paths keep their separator", () => {
  assert.equal(identifyGame("/home/u/steamapps/common/Foo/Foo_Data/Managed/a.dll").unityExe, "/home/u/steamapps/common/Foo/Foo.exe");
});
