import Course from '../model/course.model.js';
import User from '../model/user.model.js';

export const getCourse = async (req, res) => {
    try {
        const course = await Course.find();
        res.status(200).json(course);
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};

export const payCourses = async (req, res) => {
    try {
        const [userId, courseId] = req.body;
        const user = await User.findOne({ _id: userId });
        if (user.courses.includes(courseId)) {
            res.status(200).json({ message: `${courseId} already purchased` });
        }
        else {
            res.status(201).json({ message: `${courseId} is not purchased` });
        }



    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
}

export const deleteCourse = async (req, res) => {
    try {
        const id = req.params.id;
        const courseExist = await Course.findById(id);
        if (!courseExist) {
            return res.status(404).json({ message: "Course not found" });
        }

        await Course.findByIdAndDelete(id);
        res.status(200).json({ message: "Course deleted successfully" });

    } catch (error) {
        console.log(error);
    }
}

export const addCourse = async (req, res) => {
    try {

        const convertPath = (windowsPath) => { 
            return windowsPath.replace(/\\/g, '/').replace('public/', '/'); 
        };

        const { name, price, description, rating ,videos} = req.body;
        const image = req.file ? convertPath(req.file.path) : null;


        const catagory = (price == 0) ? "Free" : "Pade";

        const total_course = await Course.countDocuments()

        const id = total_course+1

        const course = new Course({ id, name, price, catagory,image, description, rating, videos:JSON.parse(videos) });
        await course.save();
        res.status(201).json({message: "Course Add Succesfuly"});

    } catch (error) {
        console.log(error);
    }
}

export const getOne = async (req, res) => {
    try {
        const id = req.params.id;
        const courseExist = await Course.findById(id);
        if (!courseExist) {
            return res.status(404).json({ message: "Course not found" });
        }
        res.status(200).json(courseExist);

    } catch (error) {
        console.log(error)
        res.status(500).json({ error: error });
    }
}

export const updatedCourse = async (req, res) => {
    try {
        const id = req.params.id;
        const courseExist = await Course.findById(id);
        if (!courseExist) {
            return res.status(404).json({ message: "Course not found" });
        }

        const updateData = await Course.findByIdAndUpdate(id,req.body,{new:true});
        res.status(200).json({ message: "Data updated successfully", data: updateData });

    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ message: "Internal server error" });
    }
}