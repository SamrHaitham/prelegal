import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NdaCreator } from "./NdaCreator";

describe("NdaCreator", () => {
  it("fills the NDA preview from the form", async () => {
    const user = userEvent.setup();
    render(<NdaCreator />);
    const form = within(screen.getByRole("region", { name: "NDA details" }));
    const preview = within(screen.getByRole("region", { name: "NDA preview" }));

    expect(preview.getByText("[Governing Law]")).toBeInTheDocument();

    await user.type(form.getByLabelText("Governing Law (state)"), "Delaware");
    await user.type(form.getByLabelText("Jurisdiction (city or county and state)"), "New Castle, DE");
    await user.clear(form.getByLabelText("MNDA Term in years"));
    await user.type(form.getByLabelText("MNDA Term in years"), "2");
    await user.selectOptions(form.getByLabelText("Term of Confidentiality"), "perpetual");

    const [party1Company] = form.getAllByLabelText("Company");
    await user.type(party1Company, "Acme Inc.");

    expect(preview.getByText("Delaware")).toBeInTheDocument();
    expect(preview.getByText("New Castle, DE")).toBeInTheDocument();
    expect(preview.getByText("Expires 2 years from Effective Date.")).toBeInTheDocument();
    expect(preview.getByText("In perpetuity.")).toBeInTheDocument();
    expect(preview.getByRole("cell", { name: "Acme Inc." })).toBeInTheDocument();
  });

  it("shows the full Standard Terms and a download button", () => {
    render(<NdaCreator />);
    expect(screen.getByText("Equitable Relief")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Download PDF" })).toBeInTheDocument();
  });
});
