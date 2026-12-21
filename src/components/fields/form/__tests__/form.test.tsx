import { describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { axe } from "vitest-axe";
import userEvent from "@testing-library/user-event";
import { z } from "zod";

import {
  defineForm,
  FormActions,
  FormCheckbox,
  FormInput,
  FormReset,
  FormSubmit,
} from "../index";

const profileSchema = z.object({
  email: z.string().email("Enter a valid email"),
  terms: z.boolean().refine((v) => v, "Accept the terms"),
});

const ProfileForm = defineForm({
  schema: profileSchema,
  defaultValues: {
    email: "",
    terms: false,
  },
});

describe("Form", () => {
  it("validates with Zod and submits valid values", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    const { container } = render(
      <ProfileForm.Form onSubmit={onSubmit}>
        <FormInput name="email" label="Email" type="email" required />
        <FormCheckbox name="terms" label="Accept terms" />
        <FormActions>
          <FormReset />
          <FormSubmit>Save</FormSubmit>
        </FormActions>
      </ProfileForm.Form>,
    );

    expect(await axe(container)).toHaveNoViolations();

    await user.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => {
      expect(screen.getByText("Enter a valid email")).toBeInTheDocument();
      expect(screen.getByText("Accept the terms")).toBeInTheDocument();
    });
    expect(onSubmit).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText(/Email/), "ada@example.com");
    await user.click(screen.getByRole("checkbox", { name: "Accept terms" }));
    await user.click(screen.getByRole("button", { name: "Save" }));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        { email: "ada@example.com", terms: true },
        expect.anything(),
      );
    });
  });
});
