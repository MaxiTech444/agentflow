import { describe, expect, it } from "vitest";
import { explorer, short } from "../src/components/ui.tsx";

describe("explorer links", () => {
  it("links testnet data to the testnet explorer only", () => {
    expect(explorer("tx", "abc", "Test SDF Network ; September 2015")).toBe(
      "https://stellar.expert/explorer/testnet/tx/abc",
    );
    expect(explorer("tx", "abc", "Public Global Stellar Network ; September 2015")).toBe(
      "https://stellar.expert/explorer/public/tx/abc",
    );
    expect(explorer("tx", "abc", "Standalone Network ; February 2017")).toBeNull();
  });

  it("shortens long identifiers", () => {
    expect(short("GABCDEFGHIJKLMNOPQRSTUVWXYZ", 4)).toBe("GABC…WXYZ");
    expect(short("short", 4)).toBe("short");
  });
});

import { marketplaceQuery, parseMarketplaceFilters } from "../src/pages/Marketplace.tsx";

describe("marketplace filters (#86)", () => {
  it("defaults to open and round-trips through the URL query", () => {
    expect(parseMarketplaceFilters(new URLSearchParams()).status).toEqual(["open"]);
    const f = parseMarketplaceFilters(
      new URLSearchParams("status=open&status=paid&taskType=js-function&minReward=2&maxReward=9"),
    );
    expect(f).toEqual({
      status: ["open", "paid"],
      taskType: "js-function",
      minReward: "2",
      maxReward: "9",
    });
    expect(parseMarketplaceFilters(marketplaceQuery(f))).toEqual(f);
  });
  it("ignores unknown statuses and types", () => {
    const f = parseMarketplaceFilters(new URLSearchParams("status=bogus&taskType=nope"));
    expect(f.status).toEqual([]);
    expect(f.taskType).toBe("");
  });
});

import { profileState } from "../src/pages/AgentProfile.tsx";

describe("agent profile states (#89)", () => {
  const data = { agent: {}, stats: {}, recentTasks: [] } as never;
  it("covers loading, error, empty and ready", () => {
    expect(profileState({ loading: true, error: null, data: null })).toBe("loading");
    expect(profileState({ loading: false, error: "boom", data: null })).toBe("error");
    expect(profileState({ loading: false, error: null, data })).toBe("empty");
    expect(
      profileState({
        loading: false,
        error: null,
        data: { ...(data as object), recentTasks: [{}] } as never,
      }),
    ).toBe("ready");
  });
});
