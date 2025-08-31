// import React, { useState } from "react";
// import { data } from "../restApi.json";
// import { Link } from "react-scroll";
// import { GiHamburgerMenu } from "react-icons/gi";
// const Navbar = () => {
//   const [show, setShow] = useState(false);
//   return (
//     <>
//       <nav>
//         <div className="logo">Feasto</div>
//         <div className={show ? "navLinks showmenu" : "navLinks"}>
//           <div className="links">
//             {data[0].navbarLinks.map((element) => (
//               <Link
//                 to={element.link}
//                 spy={true}
//                 smooth={true}
//                 duration={500}
//                 key={element.id}
//               >
//                 {element.title}
//               </Link>
//             ))}
//           </div>
//           {/* <button className="menuBtn">OUR MENU</button> */}
//           <button
//   className="menuBtn"
//   onClick={() => document.getElementById("menu-section").scrollIntoView({ behavior: "smooth" })}
// >
//   OUR MENU
// </button>

//         </div>
//         <div className="hamburger" onClick={()=> setShow(!show)}>
//                 <GiHamburgerMenu/>
//         </div>
//       </nav>
//     </>
//   );
// };

// export default Navbar;

import React, { useState } from "react";
import { data } from "../restApi.json";
import { Link } from "react-scroll";
import { GiHamburgerMenu } from "react-icons/gi";
import SideMenu from "./SideMenu"; // <-- import SideMenu

const Navbar = () => {
  const [show, setShow] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // <-- state for side menu

  return (
    <>
      <nav>
        <div className="logo">Feasto</div>
        <div className={show ? "navLinks showmenu" : "navLinks"}>
          <div className="links">
            {data[0].navbarLinks.map((element) => (
              <Link
                to={element.link}
                spy={true}
                smooth={true}
                duration={500}
                key={element.id}
              >
                {element.title}
              </Link>
            ))}
          </div>
          {/* Replace scrollIntoView with SideMenu toggle */}
          <button className="menuBtn" onClick={() => setMenuOpen(true)}>
            OUR MENU
          </button>
        </div>
        <div className="hamburger" onClick={() => setShow(!show)}>
          <GiHamburgerMenu />
        </div>
      </nav>

      {/* SideMenu Component */}
      <SideMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

export default Navbar;
