import { navIcons, navLinks } from "@/constants";
import { format, constructNow } from "date-fns";

export function Navbar() {
  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="Logo" />
        <p className="font-bold">Abu's Portfolio</p>

        <ul>
          {navLinks.map(({ id, name }) => (
            <li key={id}>
              <p>{name}</p>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <ul>
          {navIcons.map(({ id, img }) => (
            <li key={id}>
              <img src={img} alt={`Icon-${id}`} className="icon-hover" />
            </li>
          ))}
        </ul>

        <time>{format(constructNow(new Date()), "EEE dd MMM HH:mm")}</time>
      </div>
    </nav>
  );
}
