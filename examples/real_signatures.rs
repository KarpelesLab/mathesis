//! Refresh the searchable reference with
//! cargo run --quiet --example real_signatures > frontend/src/realSignatures.txt
fn main() {
    for f in mathesis::puremp::RealFunction::ALL {
        println!("{}({})", f.name(), f.parameters().join(", "));
    }
}
