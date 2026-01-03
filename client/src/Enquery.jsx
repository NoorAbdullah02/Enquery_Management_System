import Left from './form/left.jsx'
import Right from './form/right.jsx'




const Enquery = () => {

    return (
        <div>
            <h1 className='text-[40px] font-bold py-6 text-center mt-20'>
                User Enquery
            </h1>

            <div className='grid grid-cols-[30%_auto]'>
                {/* left Side */}
                <Left />

                {/* Right Side */}

                <Right />

            </div>

        </div>
    )
}


export default Enquery

