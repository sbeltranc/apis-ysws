import type { PageServerLoad } from "./$types";

let lastCall = Date.now();
let lastCallAmount = 0;

export const load: PageServerLoad = async ({ fetch }) => {
  if (lastCallAmount != 0 && Date.now() - lastCall < 60000) {
    return { rsvpAmount: lastCallAmount };
  }

  try {
    const apiCall = await fetch(
      `https://api.fillout.com/v1/api/forms/${process.env.FILLOUT_RSVP_FORM_ID}/submissions`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${process.env.FILLOUT_API_KEY}`,
        },
      },
    );

    if (!apiCall.ok) {
      return { rsvpAmount: 0 };
    }

    const data = await apiCall.json();

    lastCall = Date.now();
    lastCallAmount = data.responses.length;

    return { rsvpAmount: data.responses.length };
  } catch (error) {
    console.error(error);
    return { rsvpAmount: 0 };
  }
};
