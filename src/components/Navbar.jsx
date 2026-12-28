import { useState } from "react";
import { Link, useLocation } from "../lib/router";
import courses, { getCourseRouteHref, getCourseRouteSlug } from "../data/courses.js";
import logo from "../assets/logo.webp";
import { prefetchTestimonials } from "../lib/testimonialsCache";
import { prefetchPlacements } from "../lib/placementsCache";
// Menu panel links are hidden until the menu opens, so they preload their page only on hover or focus.
// (Otherwise Next.js preloads every hidden menu link on each page load: about 160 requests.)
function MenuLink(props) {
  const [hot, setHot] = useState(false);
  const warm = () => setHot(true);
  return <Link {...props} prefetch={hot ? null : false} onMouseEnter={warm} onFocus={warm} onTouchStart={warm} />;
}

export default function Navbar({ guideMenu = [] }) {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [menuClosed, setMenuClosed] = useState(false);

  const NAV_COURSE_LABELS = {
    "data-verse-pro": "Data Science with Gen AI",
    "devstack-fullstack-devops": "AI integrated Devstack-Fullstack-devops",
    "data-analytics": "AI-Ready Data Analytics",
    "mern-stack": "AI-Integrated MERN Stack",
    "ui-ux-design": "AI-Powered UI/UX & Graphic Design",
    "digital-marketing": "AI & Digital Marketing",
  };

  // Every course appears here unless it has `navVisible: false` in src/data/courses.js.
  const navCourses = courses.filter((course) => course.navVisible !== false);
  const courseGroups = [
    { title: "Data & AI", categories: ["data"] },
    { title: "Development", categories: ["dev"] },
    { title: "Security", categories: ["security"] },
    { title: "Design & Marketing", categories: ["design", "marketing"] },
  ].map((group) => ({ ...group, items: navCourses.filter((course) => group.categories.includes(course.category)) }));

  // Desktop courses menu: the featured courses are the large links, the rest sit in small columns.
  const featuredCourses = navCourses.filter((course) => NAV_COURSE_LABELS[course.slug]);
  const moreCourseGroups = courseGroups
    .map((group) => ({ ...group, items: group.items.filter((course) => !NAV_COURSE_LABELS[course.slug]) }))
    .filter((group) => group.items.length > 0);

  // The menu opens on hover or focus (CSS); this shuts it after a link is picked or Escape is pressed.
  const closeMenu = () => {
    setMenuClosed(true);
    document.activeElement?.blur();
  };
  const handleMenuLeave = (event) => {
    setMenuClosed(false);
    if (event.currentTarget.contains(document.activeElement)) document.activeElement.blur();
  };

  // Check if link is active
  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="navbar">
      <div
        className="nav-inner"
        style={{ display: "flex", justifyContent: "space-between" }}
      >
        {/* Logo */}
        <Link className="brand" to="/" aria-label="Home">
          <img src={logo} alt="Vinsup Skill Academy" width="303" height="122" fetchPriority="high" />
        </Link>

        {/* Desktop Menu */}
        <nav className="nav-links" aria-label="Main">
          <Link to="/" className={isActive("/") ? "active" : ""}>Home</Link>
          <Link to="/about" className={isActive("/about") ? "active" : ""}>About</Link>

          {/* Courses Dropdown */}
          <div
            className={`mega ${menuClosed ? "mega-closed" : ""}`}
            onMouseEnter={() => setMenuClosed(false)}
            onMouseLeave={handleMenuLeave}
            onFocus={() => setMenuClosed(false)}
            onKeyDown={(event) => event.key === "Escape" && closeMenu()}
          >
            <button type="button" className={`dropdown-btn ${isActive("/courses") ? "active" : ""}`}>
              <span>Courses ▾</span>
            </button>

            <div className="mega-backdrop" aria-hidden="true" />

            <div className="mega-panel">
              <div className="mega-inner">
                <div className="mega-col mega-featured">
                  <span className="mega-title">Explore Courses</span>
                  {featuredCourses.map((c) => (
                    <MenuLink
                      key={getCourseRouteSlug(c)}
                      to={getCourseRouteHref(c)}
                      onClick={closeMenu}
                      className={isActive(getCourseRouteHref(c)) ? "active" : ""}
                    >
                      {NAV_COURSE_LABELS[c.slug]}
                    </MenuLink>
                  ))}
                  <MenuLink
                    to="/courses"
                    onClick={closeMenu}
                    className={`mega-all ${location.pathname === "/courses" ? "active" : ""}`}
                  >
                    View all courses →
                  </MenuLink>
                </div>

                {moreCourseGroups.map((group) => (
                  <div className="mega-col" key={group.title}>
                    <span className="mega-title">{group.title}</span>
                    {group.items.map((c) => (
                      <MenuLink
                        key={getCourseRouteSlug(c)}
                        to={getCourseRouteHref(c)}
                        onClick={closeMenu}
                        className={isActive(getCourseRouteHref(c)) ? "active" : ""}
                      >
                        {c.title}
                      </MenuLink>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Link
            to="/testimonials"
            className={isActive("/testimonials") ? "active" : ""}
            onMouseEnter={() => prefetchTestimonials()}
            onFocus={() => prefetchTestimonials()}
          >
            Testimonials
          </Link>
          <Link
            to="/placements"
            className={isActive("/placements") ? "active" : ""}
            onMouseEnter={() => prefetchPlacements()}
            onFocus={() => prefetchPlacements()}
          >
            Placements
          </Link>
          {/* <Link to="/alumni" className={isActive("/alumni") || isActive("/alumini") ? "active" : ""}>
            Alumni
          </Link> */}
          <Link to="/playbook" className={isActive("/playbook") ? "active" : ""}>
            Play Book
          </Link>

          {/* Career guides dropdown: every guide, grouped as on the /guides page */}
          {guideMenu.length > 0 && (
            <div
              className={`mega ${menuClosed ? "mega-closed" : ""}`}
              onMouseEnter={() => setMenuClosed(false)}
              onMouseLeave={handleMenuLeave}
              onFocus={() => setMenuClosed(false)}
              onKeyDown={(event) => event.key === "Escape" && closeMenu()}
            >
              <button type="button" className={`dropdown-btn ${isActive("/guides") ? "active" : ""}`}>
                <span>Guides ▾</span>
              </button>

              <div className="mega-backdrop" aria-hidden="true" />

              <div className="mega-panel">
                <div className="mega-inner mega-guides">
                  {guideMenu.map((group, i) => (
                    <div className="mega-col" key={group.title}>
                      <span className="mega-title">{group.title}</span>
                      {/* long groups show as two side-by-side columns so the menu fits one screen */}
                      <div className={`mega-links ${group.items.length > 8 ? "mega-links-two" : ""}`}>
                        {group.items.map((g) => (
                          <MenuLink key={g.href} to={g.href} onClick={closeMenu} className={isActive(g.href) ? "active" : ""}>
                            {g.label}
                          </MenuLink>
                        ))}
                      </div>
                      {i === 0 && (
                        <MenuLink
                          to="/guides"
                          onClick={closeMenu}
                          className={`mega-all ${location.pathname === "/guides" ? "active" : ""}`}
                        >
                          View all guides →
                        </MenuLink>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <Link to="/blog" className={isActive("/blog") ? "active" : ""}>
            Events
          </Link>
          <Link to="/contact" className={isActive("/contact") ? "active" : ""}>
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="menu-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${open ? "open" : ""}`}>
        <div className="group">
          <Link to="/" onClick={() => setOpen(false)} className={isActive("/") ? "active" : ""}>
            Home
          </Link>
          <Link to="/about" onClick={() => setOpen(false)} className={isActive("/about") ? "active" : ""}>
            About
          </Link>

          <details>
            <summary>Courses</summary>
            <div className="dropdown-grid" style={{ paddingTop: 8 }}>
              {courseGroups.map((group) => (
                <div className="dropdown-group" key={group.title}>
                  <span className="dropdown-group-title">{group.title}</span>
                  {group.items.map((c) => (
                    <Link
                      key={getCourseRouteSlug(c)}
                      to={getCourseRouteHref(c)}
                      onClick={() => setOpen(false)}
                      className={isActive(getCourseRouteHref(c)) ? "active" : ""}
                    >
                      {NAV_COURSE_LABELS[c.slug] || c.title}
                    </Link>
                  ))}
                </div>
              ))}

              <Link
                to="/courses"
                onClick={() => setOpen(false)}
                style={{ marginTop: 6, fontWeight: 600 }}
                className={isActive("/courses") ? "active" : ""}
              >
                View all courses →
              </Link>
            </div>
          </details>

          <Link
            to="/testimonials"
            className={isActive("/testimonials") ? "active" : ""}
            onMouseEnter={() => prefetchTestimonials()}
            onFocus={() => prefetchTestimonials()}
            onClick={() => setOpen(false)}
          >
            Testimonials
          </Link>
          <Link
            to="/placements"
            className={isActive("/placements") ? "active" : ""}
            onMouseEnter={() => prefetchPlacements()}
            onFocus={() => prefetchPlacements()}
            onClick={() => setOpen(false)}
          >
            Placements
          </Link>
          {/* <Link to="/alumni" className={isActive("/alumni") || isActive("/alumini") ? "active" : ""} onClick={() => setOpen(false)}>
            Alumni
          </Link> */}
          <Link to="/playbook" className={isActive("/playbook") ? "active" : ""} onClick={() => setOpen(false)}>
            Play Book
          </Link>
          {guideMenu.length > 0 && (
            <details>
              <summary>Guides</summary>
              <div className="dropdown-grid" style={{ paddingTop: 8 }}>
                {guideMenu.map((group) => (
                  <div className="dropdown-group" key={group.title}>
                    <span className="dropdown-group-title">{group.title}</span>
                    {group.items.map((g) => (
                      <Link
                        key={g.href}
                        to={g.href}
                        onClick={() => setOpen(false)}
                        className={isActive(g.href) ? "active" : ""}
                      >
                        {g.label}
                      </Link>
                    ))}
                  </div>
                ))}
                <Link
                  to="/guides"
                  onClick={() => setOpen(false)}
                  style={{ marginTop: 6, fontWeight: 600 }}
                  className={location.pathname === "/guides" ? "active" : ""}
                >
                  View all guides →
                </Link>
              </div>
            </details>
          )}
          <Link to="/blog" className={isActive("/blog") ? "active" : ""} onClick={() => setOpen(false)}>
            Events
          </Link>
          <Link to="/contact" className={isActive("/contact") ? "active" : ""} onClick={() => setOpen(false)}>
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}