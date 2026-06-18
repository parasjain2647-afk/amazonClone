import sliders from "../assets/data/sliders";

function SliderSection({
start,
end,
}) {
const selectedSliders =
sliders.slice(start, end);

return (
<>
{selectedSliders.map(
(slider, index) => (
<div
className="Sliders_Section"
key={index}
>
<h2>
<b>{slider.title}</b>
</h2>

        <a href="#">
          See all offers
        </a>

        <div className="Sliders">
          {Array.from(
            {
              length:
                slider.count,
            },
            (_, i) => (
              <a
                href="#"
                key={i}
              >
                <img
                  src={`/images/sliders/${slider.folder}_${String(
                    i + 1
                  ).padStart(
                    2,
                    "0"
                  )}.jpg`}
                  alt=""
                  height="180px"
                />
              </a>
            )
          )}
        </div>
      </div>
    )
  )}
</>

);
}

export default SliderSection;