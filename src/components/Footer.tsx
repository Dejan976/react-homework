export default function Footer({ companyName }: { companyName: string }) {
  return (
    <div>
      © {new Date().getFullYear()} {companyName}
    </div>
  );
}
