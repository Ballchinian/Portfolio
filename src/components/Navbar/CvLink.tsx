import { ButtonLink } from "@ethannewiss/ui-react/react-router";
import { NewTabMark } from "@ui";

const CV_URL =
    "https://docs.google.com/document/d/1CQp5CApyHOTp70NrTtgSeIAvOunVLe-k_ZdpfKZP-qo/edit?tab=t.0";

export default function CvLink() {
    return (
        <ButtonLink to={CV_URL} target="_blank" rel="noopener noreferrer">
            CV
            <NewTabMark />
        </ButtonLink>
    );
}
