import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Status from "./Status";
import HeroesFromAPI from "./Heroes";
import { server } from "../../mocks/server";
import { http, HttpResponse } from "msw";

describe("Status component", () => {

  it('should render "🔴 Offline" and the toggle button on initial render', () => {
    render(<Status />);
    expect(screen.getByText("🔴 Offline")).toBeInTheDocument();
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it('should switch to "🟢 Online" when button is clicked once', async () => {
    render(<Status />);
    let btn = screen.getByRole("button");
    await userEvent.click(btn);
    expect(screen.getByText("🟢 Online")).toBeInTheDocument();
  });

  it('should switch back to "🔴 Offline" when button is clicked twice', async () => {
    render(<Status />);
    let btn = screen.getByRole("button");
    await userEvent.click(btn);
    await userEvent.click(btn);
    expect(screen.getByText("🔴 Offline")).toBeInTheDocument();
  });

});

describe("HeroesFromAPI component", () => {

  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  it('should display "No heroes available" when API returns an empty list', async () => {
    server.use(
      http.get("http://localhost:3000/heroes", () => {
        return HttpResponse.json([], { status: 200 });
      })
    );
    render(<HeroesFromAPI />);
    expect(await screen.findByText(/no heroes available/i)).toBeInTheDocument();
  });

  it("should render a list of heroes after successful API fetch", async () => {
    render(<HeroesFromAPI />);
    let list = await screen.findByRole("list");
    expect(list).toBeInTheDocument();
    let items = await screen.findAllByRole("listitem");
    expect(items.length).toBe(2);
    expect(items[0]).toHaveTextContent(/Super Man/i);
  });

  it.skip("BONUS: should display an error message when API request fails with status 500", () => {});

});