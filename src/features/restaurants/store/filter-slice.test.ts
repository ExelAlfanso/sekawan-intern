import { describe, expect, it } from "vitest";
import reducer, {
  clearFilters,
  setCategory,
  setOpenNow,
  setPriceRange,
} from "./filter-slice";

describe("filter reducer", () => {
  it("updates filters", () => {
    let state = reducer(undefined, setOpenNow(true));
    state = reducer(state, setPriceRange("$$"));
    state = reducer(state, setCategory("Japanese"));

    expect(state).toEqual({
      openNow: true,
      priceRange: "$$",
      category: "Japanese",
    });
  });

  it("clears filters", () => {
    const filteredState = {
      openNow: true,
      priceRange: "$$",
      category: "Japanese",
    };

    expect(reducer(filteredState, clearFilters())).toEqual({
      openNow: false,
      priceRange: "",
      category: "",
    });
  });
});
