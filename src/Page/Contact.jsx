const Contact = () => {
  return (
    <div className="min-h-screen bg-white py-16">
      <div className="max-w-5xl mx-auto px-6">

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Contact Us
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          Have any questions? Feel free to contact us.
        </p>

        <div className="space-y-4">

          <p className="text-gray-700">
            <strong>Email:</strong> support@jerseyshop.com
          </p>

          <p className="text-gray-700">
            <strong>Phone:</strong> +880 1234-567890
          </p>

          <p className="text-gray-700">
            <strong>Location:</strong> Dhaka, Bangladesh
          </p>

        </div>

      </div>
    </div>
  );
};

export default Contact;