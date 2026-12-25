// the star tracker's own parts (star-tracker/cad/star_tracker.scad), where its assembly puts them
// from the star tracker repository: https://github.com/Kronbii/star-tracker
use <star-tracker/cad/star_tracker.scad>
R = 200; screw_y = 100; hinge_h = 40; cap_z = 194; top_lift = 20; board_t = 12; sight_x = 35; sight_len = 200;
part = "";
z0 = top_lift + board_t;
if (part == "fixed") { for (y = [-55, 41]) translate([0, y, -hinge_h]) hinge_block();
  translate([R, screw_y, -hinge_h]) drive_base(); translate([R, screw_y, cap_z]) drive_cap(); }
if (part == "box") translate([45, 60, -hinge_h]) electronics_box();
if (part == "lid") translate([45, 60, -hinge_h]) electronics_lid();
if (part == "carriage") carriage();
if (part == "top") { for (y = [-38, 22]) translate([0, y, 0]) hinge_clamp();
  translate([180, 55, 0]) strike_bracket();
  translate([sight_x, -84, z0]) sight_cradle(false); translate([sight_x, 70, z0]) sight_cradle(true);
  translate([sight_x, -sight_len / 2 - 1, z0 + 18]) rotate([-90, 0, 0]) sight_cap_eye();
  translate([sight_x, sight_len / 2 + 0.8, z0 + 18]) rotate([90, 0, 0]) sight_cap_reticle(); }
