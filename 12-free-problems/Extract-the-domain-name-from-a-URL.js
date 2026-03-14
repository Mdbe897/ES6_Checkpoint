// Extract the domain name from a URL
// https://www.codewars.com/kata/514a024011ea4fb54200004b

function domainName(url) {
  // Match the main domain between protocol/subdomains and first dot
  const match = url.match(/(?:https?:\/\/)?(?:www\.)?([^\.]+)/i);
  return match ? match[1] : '';
}