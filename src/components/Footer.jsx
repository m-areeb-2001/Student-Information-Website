function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h5>Sir Syed University of Engineering and Technology</h5>
            <p className="mb-2">Information Science Department</p>
            <p className="text-muted small">
              &copy; {new Date().getFullYear()} SSUET. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <h5>Contact</h5>
            <p className="mb-1">University Campus, Karachi</p>
            <p className="mb-1">Email: info@ssuet.edu.pk</p>
            <p className="mb-0">Phone: +92-21-111-000-000</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
