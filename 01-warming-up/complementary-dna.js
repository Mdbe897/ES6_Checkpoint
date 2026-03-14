// Challenge: Complementary DNA
// Platform: CodeWars
// Language: JavaScript (ES6)

function DNAStrand(dna) {
  const complements = { A: "T", T: "A", C: "G", G: "C" };
  return dna.split("").map(nucleotide => complements[nucleotide]).join("");
}
