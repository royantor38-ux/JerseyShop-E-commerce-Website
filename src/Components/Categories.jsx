import { Link } from "react-router-dom";

const categories = [
  {
    title: "National Teams",
    image:
      "src/assets/national jersey.avif",
      link: "/national",
  },
  {
    title: "Club Jerseys",
    image:
      "src/assets/club jersey.jpg",
      link: "/club",
  },
  {
    title: "Retro Collection",
    image:
      "src/assets/retro collection.jpg",
      link: "/retro",
  },
];

const Categories = () => {
  return (
    <section className="max-w-7xl mx-auto py-20 px-8">

      <h2 className="text-4xl font-bold text-center">
        Shop By Category
      </h2>

      <p className="text-center text-gray-500 mt-3">
        Choose your favorite football jersey collection.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

        {categories.map((item, index) => (
          <Link
          to={item.link}
            key={index}
            className="rounded-xl overflow-hidden shadow-lg hover:scale-105 duration-300 cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-72 w-full object-cover"
            />

            <div className="p-6 bg-white">

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

            </div>
          </Link>
        ))}

      </div>

    </section>
  );
};

export default Categories;