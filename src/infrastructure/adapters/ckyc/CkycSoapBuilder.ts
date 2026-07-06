import { SearchRequest } from "./dto/SearchRequest";

export class CkycSoapBuilder {
  buildSearchEnvelope(request: SearchRequest): string {
    return `

<soap:Envelope
xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"
xmlns:ckyc="https://www.cersai.org.in/ckyc">

<soap:Body>

<ckyc:SearchRequest>

<ckyc:FirstName>${request.firstName}</ckyc:FirstName>

<ckyc:LastName>${request.lastName}</ckyc:LastName>

<ckyc:DOB>${request.dob}</ckyc:DOB>

<ckyc:PAN>${request.pan ?? ""}</ckyc:PAN>

<ckyc:Aadhaar>${request.aadhaar ?? ""}</ckyc:Aadhaar>

</ckyc:SearchRequest>

</soap:Body>

</soap:Envelope>

`;
  }
}
