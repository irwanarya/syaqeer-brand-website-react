import AOS from "aos";
import "aos/dist/aos.css";
import { useState, useEffect } from "react";

export default function Home() {
  useEffect(() => {
    AOS.init({
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  //navabr scroll
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* section hero */}
      <section className="text-white text-center tracking-wider h-screen">
        <div className="w-full h-10 bg-black/30 backdrop-blur-sm relative z-10 text-sm text-center flex justify-center items-center">
          <ul className="flex flex-row gap-20">
            <li>Syaqeer Kiswah</li>
            <li>syaqeerkiswah_</li>
            <li>Syakir Kiswah</li>
          </ul>
        </div>
        <nav className="w-full flex flex-row justify-between px-20 py-2 text-white  relative z-5">
          <div className="w-fit">Syaqeer</div>
          <ul className="w-fit flex flex-row gap-3">
            <li>
              <a className=" p-2 border-b-1 border-pink-300" href="#">
                Beranda
              </a>
            </li>
            <li>
              <a
                className=" p-2 hover:border-b-1 hover:border-pink-300"
                href="#"
              >
                Koleksi
              </a>
            </li>
            <li>
              <a
                className=" p-2 hover:border-b-1 hover:border-pink-300"
                href="#"
              >
                Tentang Kami
              </a>
            </li>
            <li>
              <a
                className=" p-2 hover:border-b-1 hover:border-pink-300"
                href="#"
              >
                Hubungi Kami
              </a>
            </li>
          </ul>
        </nav>

        <nav
          className={`fixed w-full flex justify-between px-20 text-black transition-all duration-500 ease-in-out h-15 items-center z-50 ${
            show ? "top-0 bg-white" : "-top-20"
          }`}
        >
          <div className="w-fit font-bold">SYAQ</div>

          <ul className="flex gap-6">
            <li>
              <a className="px-2 py-4 border-b-2 border-black">Beranda</a>
            </li>
            <li>
              <a className="px-2 py-4 hover:border-b-2 border-black">Koleksi</a>
            </li>
            <li>
              <a className="px-2 py-4 hover:border-b-2 border-black">
                Tentang Kami
              </a>
            </li>
            <li>
              <a className="px-2 py-4  hover:border-b-2 border-black">
                Hubungi Kami
              </a>
            </li>
          </ul>
        </nav>

        <div className="absolute top-0 left-0 w-full h-fit">
          <img src="/images/banner.webp" alt="banner" />
          <div className="w-full h-full bg-black/30"></div>
        </div>
        <div className="relative w-fit flex flex-row gap-8 mt-95 ml-auto mr-78">
          <button className="py-2 px-4 bg-red-200 hover:bg-red-300 text-gray-800  hover:text-white cursor-pointer">
            Order Sekarang
          </button>
          <button className="py-2 px4 bg-white/30 backdrop-blur-[5px] py-1 px-4 hover:bg-white  hover:text-gray-800 cursor-pointer">
            Lihat Koleksi
          </button>
        </div>
      </section>

      {/* section highligth */}
      <section className="flex flex-col gap-5 items-center">
        <h2 className="font-semibold text-2xl">FEATURED PRODUCT</h2>
        <div className="w-full flex flex-row justify-between px-20 py-5 gap-10">
          <div className="w-full h-110 flex flex-row gap-2">
            <div className="w-80 h-full overflow-hidden rounded-md cursor-pointer">
              <img
                src="images/produk2.webp"
                className="w-80 h-full object-cover hover:scale-110 "
                data-aos="zoom-in"
                data-aos-duration="500"
                data-aos-delay="1000"
              />
            </div>
            <div className="flex flex-col w-80 h-full overflow-hidden gap-2 rounded-md">
              <div className="w-full overflow-hidden rounded-md">
                <img
                  src="images/produk1.webp"
                  className="w-full h-full object-cover rounded-md hover:scale-110 cursor-pointer"
                  data-aos="zoom-in"
                  data-aos-duration="500"
                  data-aos-delay="1300"
                />
              </div>
              <div className="w-full overflow-hidden rounded-md">
                <img
                  src="images/produk3.webp"
                  className="h-full w-full object-cover rounded-md hover:scale-110 cursor-pointer"
                  data-aos="zoom-in"
                  data-aos-duration="500"
                  data-aos-delay="1600"
                />
              </div>
            </div>
          </div>
          <div className="w-full text-[72px] font-extrabold text-black leading-none">
            <div
              className="relative w-full"
              data-aos="fade-right"
              data-aos-duration="1000"
            >
              <h2 className="relative m-0 tracking-widest z-5">SYAQEER</h2>
              <h2 className="absolute top-1 left-1 m-0 tracking-widest text-gray-700/60 blur-[1px]">
                SYAQEER
              </h2>
            </div>

            <div
              className="relative w-full"
              data-aos="fade-left"
              data-aos-duration="1000"
            >
              <h2 className="relative m-0 tracking-widest z-5">KISWAH</h2>
              <h2 className="absolute top-2 left-1 m-0 tracking-widest text-gray-700/60 blur-[1px]">
                KISWAH
              </h2>
            </div>

            <p
              className="text-xl text-black font-semibold mt-7"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum,
              quisquam at in facilis porro necessitatibus perspiciatis
              exercitationem aperiam corrupti ipsa a quae enim consequatur fuga
              laborum illum maxime sit. Minus tenetur voluptatum, suscipit,
              natus vel exercitationem odio soluta ipsam similique recusandae
              laudantium distinctio repellat molestiae sit accusamus.
            </p>
          </div>
        </div>
      </section>

      {/* Product Favorite */}
      <section className="px-20 py-10 flex flex-col items-center gap-10 ">
        <h2 className="font-semibold text-2xl">BEST SELER</h2>
        <div className="w-full flex flex-row justify-between gap-7">
          <div className="w-full flex flex-col items-center gap-1">
            <img
              src="images/produk5.webp"
              alt=""
              className="h-60 object-cover mb-3 w-full"
            />
            <h2 className="font-semibold text-xl">Naima Dress</h2>
            <p>Rp. 250.000</p>
          </div>

          <div className="w-full flex flex-col items-center gap-1">
            <img
              src="images/produk6.webp"
              alt=""
              className="h-60 w-full object-cover mb-3"
            />
            <h2 className="font-semibold text-xl">Naima Dress</h2>
            <p>Rp. 250.000</p>
          </div>

          <div className="w-full flex flex-col items-center gap-1">
            <img
              src="images/produk7.webp"
              alt=""
              className="h-60 object-cover w-full mb-3"
            />
            <h2 className="font-semibold text-xl">Naima Dress</h2>
            <p>Rp. 250.000</p>
          </div>

          <div className="w-full flex flex-col items-center gap-1">
            <img
              src="images/produk8.webp"
              alt=""
              className="h-60 object-cover w-full mb-3"
            />
            <h2 className="font-semibold text-xl">Naima Dress</h2>
            <p>Rp. 250.000</p>
          </div>
        </div>

        <div className="w-full flex flex-row justify-between gap-7">
          <div className="w-full flex flex-col items-center gap-1">
            <img
              src="images/produk9.webp"
              alt=""
              className="h-60 object-cover mb-3 w-full"
            />
            <h2 className="font-semibold text-xl">Naima Dress</h2>
            <p>Rp. 250.000</p>
          </div>

          <div className="w-full flex flex-col items-center gap-1">
            <img
              src="images/produk10.webp"
              alt=""
              className="h-60 w-full object-cover mb-3"
            />
            <h2 className="font-semibold text-xl">Naima Dress</h2>
            <p>Rp. 250.000</p>
          </div>

          <div className="w-full flex flex-col items-center gap-1">
            <img
              src="images/produk11.webp"
              alt=""
              className="h-60 object-cover w-full mb-3"
            />
            <h2 className="font-semibold text-xl">Naima Dress</h2>
            <p>Rp. 250.000</p>
          </div>

          <div className="w-full flex flex-col items-center gap-1">
            <img
              src="images/produk12.webp"
              alt=""
              className="h-60 object-cover w-full mb-3"
            />
            <h2 className="font-semibold text-xl">Naima Dress</h2>
            <p>Rp. 250.000</p>
          </div>
        </div>

        <button className="px-6 py-3 text-gray-800 border-b-2 border-black hover:border-red-300 cursor-pointer  font-semibold">
          VIEW ALL
        </button>
      </section>

      {/* our service */}

      <section className="w-full h-100 bg-gray-100 px20 py-10">
        <div className=""></div>
      </section>
    </>
  );
}
