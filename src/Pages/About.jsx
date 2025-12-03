import React from 'react'

function About() {
  return (
    <>
      <section className="text-gray-600 body-font">
        <div className="container mx-auto flex px-5 py-24 items-center justify-center flex-col">
          <img 
            className="lg:w-2/6 md:w-3/6 w-5/6 mb-10 object-cover object-center rounded" 
            alt="about" 
            src="https://img.freepik.com/free-vector/about-us-concept-illustration_114360-639.jpg"
          />
          <div className="text-center lg:w-2/3 w-full">
            <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-gray-900">
              About Us
            </h1>
            <p className="mb-8 leading-relaxed">
              Welcome to our website! We are a passionate team dedicated to building 
              modern and responsive web applications using technologies like React, Node.js, 
              and MongoDB. Our goal is to create intuitive, beautiful, and high-performing 
              user experiences for everyone.
            </p>
            <div className="flex justify-center">
              <button className="inline-flex text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
