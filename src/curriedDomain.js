function curriedDomain(protocol) {
  return function (domainName) {
    return function (tld) {
      // TODO: сформувати адресу protocol://domainName.tld
      return protocol + '://' + domainName + '.' + tld;
    };
  };
}

export { curriedDomain };
